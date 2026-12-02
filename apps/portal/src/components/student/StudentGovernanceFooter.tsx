import { ShieldCheck, PhoneCall } from "lucide-react";

export default function StudentGovernanceFooter() {
  return (
    <div className="space-y-4 pt-2">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E5E5EF] bg-[#FAF6FF] p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)] lg:col-span-9">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#BD4FFC]" />
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#3F01AD]">
                INSTITUTIONAL GOVERNANCE &amp; SAFEGUARDING STANDARDS
              </p>
              <p className="text-xs leading-relaxed text-[#615E83]">
                All student portal activity and academic records are protected under school safeguarding
                standards and NDPR data protection guidelines for minors. Academic and welfare
                requests are logged for auditability.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-medium text-[#3F01AD]">
                <span>Student Code of Conduct</span>
                <span>•</span>
                <span>NDPR Privacy Notice</span>
                <span>•</span>
                <span className="font-mono text-[#757575]">SHA-256: f4c2-2026-stud-9921</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-lg border border-[#F5C2C7] bg-[#FFF5F5] p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)] lg:col-span-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#B42318]">
            <PhoneCall className="h-4 w-4 shrink-0" />
            <span>CAMPUS WELFARE DESK</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#2D2D2D]">+234 1 800 MIGHTY</p>
          <p className="text-[11px] text-[#757575]">24/7 Student Safety &amp; Welfare Line</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E5EF] pt-3 text-xs text-[#757575]">
        <p>© 2026 LMS Multi-Tenant Platform. All Rights Reserved. • NDPR &amp; Safeguarding Aligned</p>
        <div className="flex items-center gap-4">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Academic Charter</span>
        </div>
      </div>
    </div>
  );
}