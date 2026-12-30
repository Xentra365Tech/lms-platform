import type { FastifyInstance } from "fastify";
import { pool } from "../db/pool.js";
import { requireAuth, requireRoles } from "../middleware/auth.js";

function getTenantId(request: {
  authUser: { role: string; tenant_id: string | null } | null;
  tenant?: { tenantId?: string; id?: string } | null;
}): string | null {
  return (
    request.tenant?.tenantId ??
    request.tenant?.id ??
    request.authUser?.tenant_id ??
    null
  );
}

export async function registerLmsRoutes(app: FastifyInstance) {
  // 1. Academic Sessions
  app.get("/api/sessions", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const { rows } = await pool.query(
      `SELECT * FROM public.academic_sessions WHERE tenant_id = $1 ORDER BY created_at DESC`,
      [tenantId]
    );
    return { sessions: rows };
  });

  app.post(
    "/api/sessions",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const body = request.body as {
        name: string;
        active_term?: "Term 1" | "Term 2" | "Term 3";
        is_current?: boolean;
      };

      const { rows } = await pool.query(
        `INSERT INTO public.academic_sessions (tenant_id, name, active_term, is_current)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [tenantId, body.name, body.active_term ?? "Term 1", body.is_current ?? false]
      );
      return reply.code(201).send({ session: rows[0] });
    }
  );

  // 2. Classes, Subjects & Timetables
  app.get("/api/classes", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const { rows } = await pool.query(
      `SELECT * FROM public.classes WHERE tenant_id = $1 ORDER BY name ASC`,
      [tenantId]
    );
    return { classes: rows };
  });

  app.get("/api/subjects", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const { rows } = await pool.query(
      `SELECT * FROM public.subjects WHERE tenant_id = $1 ORDER BY name ASC`,
      [tenantId]
    );
    return { subjects: rows };
  });

  app.get("/api/timetables", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const query = request.query as { class_id?: string; session_id?: string };
    const clauses = [`tenant_id = $1`];
    const params: unknown[] = [tenantId];

    if (query.class_id) {
      params.push(query.class_id);
      clauses.push(`class_id = $${params.length}`);
    }
    if (query.session_id) {
      params.push(query.session_id);
      clauses.push(`session_id = $${params.length}`);
    }

    const { rows } = await pool.query(
      `SELECT * FROM public.timetables WHERE ${clauses.join(" AND ")}`,
      params
    );
    return { timetables: rows };
  });

  // 3. Students & Staff
  app.get(
    "/api/students",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "TEACHER", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const { rows } = await pool.query(
        `SELECT s.id, s.admission_no, s.current_class_id, s.gender, s.status,
                u.full_name, u.email
         FROM public.students s
         JOIN public.users u ON u.id = s.user_id
         WHERE s.tenant_id = $1
         ORDER BY u.full_name ASC`,
        [tenantId]
      );
      return { students: rows };
    }
  );

  app.get(
    "/api/staff",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const { rows } = await pool.query(
        `SELECT sp.id, sp.user_id, sp.employee_no, sp.designation, sp.department,
                sp.is_class_teacher, u.full_name, u.email, u.role, u.is_active
         FROM public.staff_profiles sp
         JOIN public.users u ON u.id = sp.user_id
         WHERE u.tenant_id = $1
         ORDER BY u.full_name ASC`,
        [tenantId]
      );
      return { staff: rows };
    }
  );

  // 4. Attendance (GET + upsert per student + date)
  app.get("/api/attendance", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const query = request.query as {
      class_id?: string;
      session_id?: string;
      attendance_date?: string;
    };
    const clauses = [`tenant_id = $1`];
    const params: unknown[] = [tenantId];

    if (query.class_id) {
      params.push(query.class_id);
      clauses.push(`class_id = $${params.length}`);
    }
    if (query.session_id) {
      params.push(query.session_id);
      clauses.push(`session_id = $${params.length}`);
    }
    if (query.attendance_date) {
      params.push(query.attendance_date);
      clauses.push(`attendance_date = $${params.length}`);
    }

    const { rows } = await pool.query(
      `SELECT * FROM public.attendance_records
       WHERE ${clauses.join(" AND ")}
       ORDER BY attendance_date DESC`,
      params
    );
    return { records: rows };
  });

  app.post(
    "/api/attendance",
    { preHandler: [requireAuth, requireRoles("TEACHER", "SCHOOL_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const body = request.body as {
        student_id: string;
        class_id: string;
        session_id: string;
        term: "Term 1" | "Term 2" | "Term 3";
        attendance_date: string;
        status: "present" | "absent" | "late" | "excused";
        remark?: string;
      };

      const { rows } = await pool.query(
        `INSERT INTO public.attendance_records
           (tenant_id, student_id, class_id, session_id, term, attendance_date, status, remark, recorded_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (tenant_id, student_id, attendance_date)
         DO UPDATE SET
           status = EXCLUDED.status,
           remark = EXCLUDED.remark,
           recorded_by = EXCLUDED.recorded_by
         RETURNING *`,
        [
          tenantId,
          body.student_id,
          body.class_id,
          body.session_id,
          body.term,
          body.attendance_date,
          body.status,
          body.remark ?? null,
          request.authUser!.id,
        ]
      );

      return reply.code(201).send({ attendance: rows[0] });
    }
  );

  // 5. Grades / Assessments (GET + upsert CA1 + CA2 + Exam)
  app.get("/api/grades", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const query = request.query as {
      class_id?: string;
      subject_id?: string;
      session_id?: string;
      term?: string;
    };
    const clauses = [`tenant_id = $1`];
    const params: unknown[] = [tenantId];

    if (query.class_id) {
      params.push(query.class_id);
      clauses.push(`class_id = $${params.length}`);
    }
    if (query.subject_id) {
      params.push(query.subject_id);
      clauses.push(`subject_id = $${params.length}`);
    }
    if (query.session_id) {
      params.push(query.session_id);
      clauses.push(`session_id = $${params.length}`);
    }
    if (query.term) {
      params.push(query.term);
      clauses.push(`term = $${params.length}`);
    }

    const { rows } = await pool.query(
      `SELECT * FROM public.assessments_and_grades
       WHERE ${clauses.join(" AND ")}
       ORDER BY updated_at DESC`,
      params
    );
    return { grades: rows };
  });

  app.post(
    "/api/grades",
    { preHandler: [requireAuth, requireRoles("TEACHER", "SCHOOL_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const body = request.body as {
        student_id: string;
        class_id: string;
        subject_id: string;
        session_id: string;
        term: "Term 1" | "Term 2" | "Term 3";
        ca1_score: number;
        ca2_score: number;
        exam_score: number;
        grade?: string;
        teacher_remark?: string;
      };

      const { rows } = await pool.query(
        `INSERT INTO public.assessments_and_grades
           (tenant_id, student_id, class_id, subject_id, session_id, term,
            ca1_score, ca2_score, exam_score, grade, teacher_remark, recorded_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (tenant_id, student_id, subject_id, session_id, term)
         DO UPDATE SET
           ca1_score = EXCLUDED.ca1_score,
           ca2_score = EXCLUDED.ca2_score,
           exam_score = EXCLUDED.exam_score,
           grade = EXCLUDED.grade,
           teacher_remark = EXCLUDED.teacher_remark,
           recorded_by = EXCLUDED.recorded_by,
           updated_at = NOW()
         RETURNING *`,
        [
          tenantId,
          body.student_id,
          body.class_id,
          body.subject_id,
          body.session_id,
          body.term,
          body.ca1_score,
          body.ca2_score,
          body.exam_score,
          body.grade ?? null,
          body.teacher_remark ?? null,
          request.authUser!.id,
        ]
      );

      return reply.code(201).send({ grade: rows[0] });
    }
  );

  // 6. Invoices & Announcements
  app.get("/api/invoices", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const { rows } = await pool.query(
      `SELECT * FROM public.invoices WHERE tenant_id = $1 ORDER BY created_at DESC`,
      [tenantId]
    );
    return { invoices: rows };
  });

  app.get("/api/announcements", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    const { rows } = await pool.query(
      `SELECT * FROM public.announcements
       WHERE tenant_id IS NULL OR tenant_id = $1
       ORDER BY published_at DESC NULLS LAST, created_at DESC`,
      [tenantId]
    );
    return { announcements: rows };
  });

  app.post(
    "/api/announcements",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const body = request.body as {
        title: string;
        body: string;
        target_role?: string | null;
        channels?: string[];
        publish_now?: boolean;
      };

      const { rows } = await pool.query(
        `INSERT INTO public.announcements (tenant_id, title, body, target_role, published_at, created_by)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [
          tenantId,
          body.title,
          body.body,
          body.target_role ?? null,
          body.publish_now === false ? null : new Date().toISOString(),
          request.authUser!.id,
        ]
      );

      return reply.code(201).send({ announcement: rows[0] });
    }
  );

  // 7. Super Admin: Tenants & Audit Logs
  app.get(
    "/api/tenants",
    { preHandler: [requireAuth, requireRoles("SUPER_ADMIN")] },
    async () => {
      const { rows } = await pool.query(
        `SELECT * FROM public.tenants ORDER BY created_at DESC`
      );
      return { tenants: rows };
    }
  );

  app.get(
    "/api/audit",
    { preHandler: [requireAuth, requireRoles("SUPER_ADMIN")] },
    async () => {
      const { rows } = await pool.query(
        `SELECT * FROM public.audit_logs ORDER BY created_at DESC LIMIT 100`
      );
      return { logs: rows };
    }
  );
}