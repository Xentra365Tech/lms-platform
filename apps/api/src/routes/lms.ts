import crypto from "node:crypto";
import type { FastifyInstance } from "fastify";
import { createClient } from "@supabase/supabase-js";
import { pool } from "../db/pool.js";
import { requireAuth, requireRoles } from "../middleware/auth.js";

const supabaseAdmin =
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;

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

function getPgCode(err: unknown): string | undefined {
  if (!err || typeof err !== "object") return undefined;
  const record = err as { code?: unknown; cause?: { code?: unknown } };
  if (typeof record.code === "string") return record.code;
  if (typeof record.cause?.code === "string") return record.cause.code;
  return undefined;
}

function slugifyEmailPart(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "")
    .slice(0, 24) || "teacher";
}

function generateOnboardingPin(): string {
  const num = crypto.randomInt(100000, 999999);
  return String(num);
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
        name?: string;
        active_term?: string;
        current_term?: string;
        is_current?: boolean;
        is_active?: boolean;
      };

      const name = body.name?.trim();
      if (!name) return reply.code(400).send({ error: "NAME_REQUIRED" });

      const termMap: Record<string, "Term 1" | "Term 2" | "Term 3"> = {
        "first term": "Term 1",
        "term 1": "Term 1",
        "1st term": "Term 1",
        "second term": "Term 2",
        "term 2": "Term 2",
        "2nd term": "Term 2",
        "third term": "Term 3",
        "term 3": "Term 3",
        "3rd term": "Term 3",
      };

      const rawTerm = String(body.current_term ?? body.active_term ?? "Term 1")
        .trim()
        .toLowerCase();
      const currentTerm = termMap[rawTerm];

      if (!currentTerm) {
        return reply.code(400).send({ error: "INVALID_TERM" });
      }

      const isActive = body.is_active ?? body.is_current ?? true;

      const { rows } = await pool.query(
        `INSERT INTO public.academic_sessions (tenant_id, name, current_term, is_active)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [tenantId, name, currentTerm, isActive]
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

  app.post(
    "/api/classes",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const body = request.body as { name?: string; wing?: string };
      if (!body.name?.trim()) return reply.code(400).send({ error: "NAME_REQUIRED" });

      const wing = body.wing?.trim() || "Senior (SSS)";

      const { rows } = await pool.query(
        `INSERT INTO public.classes (tenant_id, wing, name)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [tenantId, wing, body.name.trim()]
      );
      return reply.code(201).send({ class: rows[0] });
    }
  );

  app.get("/api/subjects", { preHandler: [requireAuth] }, async (request, reply) => {
    const tenantId = getTenantId(request);
    if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

    const { rows } = await pool.query(
      `SELECT * FROM public.subjects WHERE tenant_id = $1 ORDER BY name ASC`,
      [tenantId]
    );
    return { subjects: rows };
  });

  app.post(
    "/api/subjects",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });

      const body = request.body as {
        code?: string;
        name?: string;
      };
      if (!body.code?.trim() || !body.name?.trim()) {
        return reply.code(400).send({ error: "CODE_AND_NAME_REQUIRED" });
      }

      const { rows } = await pool.query(
        `INSERT INTO public.subjects (tenant_id, code, name)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [tenantId, body.code.trim().toUpperCase(), body.name.trim()]
      );
      return reply.code(201).send({ subject: rows[0] });
    }
  );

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

  // 3. Students & Staff / Teachers
 app.post(
    "/api/students",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });
      if (!supabaseAdmin) {
        return reply.code(500).send({ error: "SUPABASE_ADMIN_NOT_CONFIGURED" });
      }

      const body = request.body as {
        full_name?: string;
        admission_no?: string;
        enrollment_year?: number | string;
        current_class_id?: string | null;
        gender?: string | null;
        date_of_birth?: string | null;
        parent_full_name?: string;
        parent_email?: string;
        parent_password?: string;
      };

      const fullName = body.full_name?.trim();
      if (!fullName) {
        return reply.code(400).send({ error: "STUDENT_NAME_REQUIRED" });
      }

      const tenantRes = await pool.query<{ name: string; slug: string }>(
        `SELECT name, slug FROM public.tenants WHERE id = $1::uuid LIMIT 1`,
        [tenantId]
      );
      const schoolName = tenantRes.rows[0]?.name ?? "SCH";
      const schoolSlug = tenantRes.rows[0]?.slug ?? "school";

      const acronym =
        schoolName
          .replace(/[^a-zA-Z0-9\s]/g, " ")
          .trim()
          .split(/\s+/)
          .map((w) => w[0] ?? "")
          .join("")
          .toUpperCase()
          .slice(0, 3)
          .padEnd(3, "X");

      const year = String(body.enrollment_year ?? new Date().getUTCFullYear()).replace(/\D/g, "") || "2027";
      const random4 = String(crypto.randomInt(1000, 10000));
      const admissionNo =
        body.admission_no?.trim().toUpperCase() || `${acronym}/${year}/${random4}`;

      const studentPin = String(crypto.randomInt(1000, 10000));
      const admissionSlug = admissionNo.toLowerCase().replace(/[^a-z0-9]+/g, ".");
      const internalLoginId = `stu.${admissionSlug}@${schoolSlug}.portal`;
      const authPassword = `Pin#${studentPin}-${crypto.randomBytes(6).toString("hex")}`;

      const { data: studentAuth, error: studentAuthErr } =
        await supabaseAdmin.auth.admin.createUser({
          email: internalLoginId,
          password: authPassword,
          email_confirm: true,
          user_metadata: {
            full_name: fullName,
            role: "STUDENT",
            admission_no: admissionNo,
            must_change_pin: true,
          },
        });

      if (studentAuthErr || !studentAuth.user) {
        return reply.code(400).send({
          error: "STUDENT_AUTH_FAILED",
          detail: studentAuthErr?.message,
        });
      }

      let parentAuthUserId: string | null = null;
      const parentEmail = body.parent_email?.trim().toLowerCase();
      const parentName = body.parent_full_name?.trim();
      const parentPassword =
        body.parent_password?.trim() || `Par#${crypto.randomBytes(6).toString("hex")}`;

      if (parentEmail && parentName) {
        const { data: parentAuth, error: parentAuthErr } =
          await supabaseAdmin.auth.admin.createUser({
            email: parentEmail,
            password: parentPassword,
            email_confirm: true,
            user_metadata: { full_name: parentName },
          });
        if (parentAuthErr || !parentAuth.user) {
          await supabaseAdmin.auth.admin.deleteUser(studentAuth.user.id).catch(() => {});
          return reply.code(400).send({
            error: "PARENT_AUTH_FAILED",
            detail: parentAuthErr?.message,
          });
        }
        parentAuthUserId = parentAuth.user.id;
      }

      const client = await pool.connect();
      try {
        await client.query("BEGIN");

        const studentUserRes = await client.query<{ id: string }>(
          `INSERT INTO public.users (auth_user_id, tenant_id, full_name, email, role, is_active)
           VALUES ($1, $2, $3, $4, 'STUDENT', true)
           RETURNING id`,
          [studentAuth.user.id, tenantId, fullName, internalLoginId]
        );

        const studentRes = await client.query(
          `INSERT INTO public.students
             (tenant_id, user_id, admission_no, current_class_id, gender, date_of_birth, status)
           VALUES ($1, $2, $3, $4, $5, $6, 'active')
           RETURNING *`,
          [
            tenantId,
            studentUserRes.rows[0].id,
            admissionNo,
            body.current_class_id ?? null,
            body.gender ?? null,
            body.date_of_birth ?? null,
          ]
        );

        let parentUserId: string | null = null;
        if (parentAuthUserId && parentEmail && parentName) {
          const parentUserRes = await client.query<{ id: string }>(
            `INSERT INTO public.users (auth_user_id, tenant_id, full_name, email, role, is_active)
             VALUES ($1, $2, $3, $4, 'PARENT', true)
             RETURNING id`,
            [parentAuthUserId, tenantId, parentName, parentEmail]
          );
          parentUserId = parentUserRes.rows[0].id;
        }

        await client.query("COMMIT");
        return reply.code(201).send({
          student: studentRes.rows[0],
          parent_user_id: parentUserId,
          credentials: {
            admission_no: admissionNo,
            student_pin: studentPin,
            ...(parentUserId && parentEmail
              ? { parent_email: parentEmail, parent_temp_password: parentPassword }
              : {}),
          },
        });
      } catch (err) {
        await client.query("ROLLBACK");
        await supabaseAdmin.auth.admin.deleteUser(studentAuth.user.id).catch(() => {});
        if (parentAuthUserId) {
          await supabaseAdmin.auth.admin.deleteUser(parentAuthUserId).catch(() => {});
        }
        const code = getPgCode(err);
        if (code === "23505") {
          return reply.code(409).send({ error: "ADMISSION_OR_USER_EXISTS" });
        }
        throw err;
      } finally {
        client.release();
      }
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

  app.post(
    "/api/teachers",
    { preHandler: [requireAuth, requireRoles("SCHOOL_ADMIN", "SUPER_ADMIN")] },
    async (request, reply) => {
      const tenantId = getTenantId(request);
      if (!tenantId) return reply.code(400).send({ error: "TENANT_REQUIRED" });
      if (!supabaseAdmin) {
        return reply.code(500).send({ error: "SUPABASE_ADMIN_NOT_CONFIGURED" });
      }

      const body = request.body as {
        full_name?: string;
        contact_email?: string | null;
        phone?: string | null;
        wing?: string;
        role_type?: "CLASS_TEACHER" | "SUBJECT_TEACHER" | "BOTH";
        form_class_id?: string | null;
        employee_no?: string | null;
        department?: string | null;
      };

      const fullName = body.full_name?.trim();
      if (!fullName) return reply.code(400).send({ error: "FULL_NAME_REQUIRED" });

      const roleType = body.role_type ?? "SUBJECT_TEACHER";
      const wing = body.wing?.trim() || "Senior (SSS)";
      const isClassTeacher = roleType === "CLASS_TEACHER" || roleType === "BOTH";

      const tenantRes = await pool.query<{ slug: string }>(
        `SELECT slug FROM public.tenants WHERE id = $1::uuid LIMIT 1`,
        [tenantId]
      );
      const slug = tenantRes.rows[0]?.slug || "school";

      const suffix = crypto.randomBytes(2).toString("hex");
      const employeeNo = body.employee_no?.trim() || `TCH-${suffix.toUpperCase()}`;
      const loginEmail = `${slugifyEmailPart(fullName)}.${suffix}@${slug}.school`;
      const onboardingPin = generateOnboardingPin();
      const authPassword = `Pin#${onboardingPin}-${crypto.randomBytes(6).toString("hex")}`;

      const { data: authRes, error: authErr } = await supabaseAdmin.auth.admin.createUser({
        email: loginEmail,
        password: authPassword,
        email_confirm: true,
        user_metadata: {
          full_name: fullName,
          wing,
          role_type: roleType,
          must_change_pin: true,
        },
      });

      if (authErr || !authRes.user) {
        return reply.code(400).send({
          error: "TEACHER_AUTH_CREATE_FAILED",
          detail: authErr?.message,
        });
      }

      const client = await pool.connect();
      try {
        await client.query("BEGIN");

        const userRes = await client.query<{ id: string }>(
          `INSERT INTO public.users (auth_user_id, tenant_id, full_name, email, role, is_active)
           VALUES ($1, $2, $3, $4, 'TEACHER', true)
           RETURNING id`,
          [authRes.user.id, tenantId, fullName, loginEmail]
        );

        const userId = userRes.rows[0].id;

        const staffRes = await client.query(
          `INSERT INTO public.staff_profiles
             (tenant_id, user_id, employee_no, designation, department, is_class_teacher)
           VALUES ($1, $2, $3, $4, $5, $6)
           RETURNING *`,
          [
            tenantId,
            userId,
            employeeNo,
            roleType === "CLASS_TEACHER"
              ? "Class Teacher"
              : roleType === "BOTH"
                ? "Class & Subject Teacher"
                : "Subject Teacher",
            body.department?.trim() || wing,
            isClassTeacher,
          ]
        );
        await client.query("COMMIT");

        return reply.code(201).send({
          teacher: staffRes.rows[0],
          credentials: {
            login_email: loginEmail,
            onboarding_pin: onboardingPin,
            employee_no: employeeNo,
            wing,
            role_type: roleType,
            must_change_pin: true,
          },
        });
      } catch (err) {
        await client.query("ROLLBACK");
        await supabaseAdmin.auth.admin.deleteUser(authRes.user.id).catch(() => {});
        const code = getPgCode(err);
        if (code === "23505") return reply.code(409).send({ error: "TEACHER_ALREADY_EXISTS" });
        throw err;
      } finally {
        client.release();
      }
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

  // 7. Super Admin: Tenants, Status Toggle, Onboarding & Audit Logs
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

  app.patch(
    "/api/super-admin/tenants/:id/status",
    { preHandler: [requireAuth, requireRoles("SUPER_ADMIN")] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const body = request.body as {
        status: "active" | "suspended" | "trial" | "pending_payment";
      };
      const allowed = new Set(["active", "suspended", "trial", "pending_payment"]);
      const nextStatus = String(body.status ?? "").toLowerCase();

      if (!allowed.has(nextStatus)) {
        return reply.code(400).send({ error: "INVALID_STATUS" });
      }

      const { rows } = await pool.query(
        `UPDATE public.tenants
         SET onboarding_status = $1, updated_at = NOW()
         WHERE id = $2
         RETURNING *`,
        [nextStatus, id]
      );

      if (!rows.length) {
        return reply.code(404).send({ error: "TENANT_NOT_FOUND" });
      }

      return { tenant: rows[0] };
    }
  );

  app.post(
    "/api/super-admin/schools/onboard",
    { preHandler: [requireAuth, requireRoles("SUPER_ADMIN")] },
    async (request, reply) => {
      const body = request.body as {
        name: string;
        slug: string;
        state?: string;
        lga?: string;
        scope?: string;
        plan?: string;
        admin_full_name: string;
        admin_email: string;
        admin_password: string;
      };

      const slug = body.slug?.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
      if (!body.name?.trim() || !slug || !body.admin_email?.trim() || !body.admin_password) {
        return reply.code(400).send({ error: "MISSING_REQUIRED_FIELDS" });
      }

      if (!supabaseAdmin) {
        return reply.code(500).send({ error: "SUPABASE_ADMIN_NOT_CONFIGURED" });
      }

      const normalizedEmail = body.admin_email.trim().toLowerCase();
      const { data: authData, error: authErr } =
        await supabaseAdmin.auth.admin.createUser({
          email: normalizedEmail,
          password: body.admin_password,
          email_confirm: true,
          user_metadata: { full_name: body.admin_full_name.trim() },
        });

      if (authErr || !authData.user) {
        return reply
          .code(400)
          .send({ error: "AUTH_USER_CREATE_FAILED", detail: authErr?.message });
      }

      const authUserId = authData.user.id;
      const client = await pool.connect();
      try {
        await client.query("BEGIN");

        const tenantRes = await client.query(
          `INSERT INTO public.tenants (name, slug, state, lga, scope, plan, onboarding_status)
           VALUES ($1, $2, $3, $4, $5, $6, 'active')
           RETURNING *`,
          [
            body.name.trim(),
            slug,
            body.state?.trim() || "Kwara",
            body.lga?.trim() || "Ilorin South",
            body.scope?.trim() || "Primary – SS 3",
            body.plan ?? "standard",
          ]
        );
        const tenant = tenantRes.rows[0];

        const adminRes = await client.query(
          `INSERT INTO public.users (auth_user_id, tenant_id, full_name, email, role, is_active)
           VALUES ($1, $2, $3, $4, 'SCHOOL_ADMIN', true)
           RETURNING id, auth_user_id, tenant_id, full_name, email, role, is_active`,
          [authUserId, tenant.id, body.admin_full_name.trim(), normalizedEmail]
        );

        await client.query("COMMIT");
        return reply.code(201).send({ tenant, admin: adminRes.rows[0] });
      } catch (err) {
        await client.query("ROLLBACK");
        await supabaseAdmin.auth.admin.deleteUser(authUserId).catch(() => {});
        const code = getPgCode(err);
        if (code === "23505") {
          return reply.code(409).send({ error: "TENANT_OR_ADMIN_ALREADY_EXISTS" });
        }
        if (code === "23502" || code === "22P02") {
          return reply.code(400).send({ error: "INVALID_ONBOARDING_DATA" });
        }
        throw err;
      } finally {
        client.release();
      }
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