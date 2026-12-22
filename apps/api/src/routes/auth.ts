import type { FastifyInstance } from "fastify";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

export async function registerAuthRoutes(app: FastifyInstance) {
  app.get(
    "/api/auth/me",
    { preHandler: [requireAuth] },
    async (request) => {
      const user = request.authUser!;

      let studentProfile = null;
      let staffProfile = null;
      let wards: Array<{ student_id: string; admission_no: string; full_name: string }> = [];

      if (user.role === "STUDENT") {
        const res = await pool.query(
          `SELECT id, admission_no, current_class_id, status
           FROM public.students
           WHERE user_id = $1
           LIMIT 1`,
          [user.id]
        );
        studentProfile = res.rows[0] ?? null;
      }

      if (user.role === "TEACHER" || user.role === "SCHOOL_ADMIN") {
        const res = await pool.query(
          `SELECT id, employee_no, designation, department, is_class_teacher
           FROM public.staff_profiles
           WHERE user_id = $1
           LIMIT 1`,
          [user.id]
        );
        staffProfile = res.rows[0] ?? null;
      }

      if (user.role === "PARENT") {
        const res = await pool.query(
          `SELECT s.id AS student_id, s.admission_no, u.full_name
           FROM public.parent_student_links psl
           JOIN public.students s ON s.id = psl.student_id
           JOIN public.users u ON u.id = s.user_id
           WHERE psl.parent_user_id = $1`,
          [user.id]
        );
        wards = res.rows;
      }

      return {
        user,
        tenant: request.tenant,
        studentProfile,
        staffProfile,
        wards,
      };
    }
  );
}