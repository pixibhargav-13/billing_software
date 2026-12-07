import {
  UserCog,
  FileText,
  UserPlus,
  UserCheck,
  CalendarClock,
  Banknote,
  BarChart3,
} from "lucide-react";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "HR & Payroll Administration — Acuentra",
  description:
    "Outsourced HR administration — employee records, recruitment coordination, onboarding and offboarding, attendance and leave, payroll inputs and HR reporting.",
};

export default function HRPayrollPage() {
  return (
    <ServicePage
      icon={UserCog}
      eyebrow="HR & Payroll Administration"
      title={
        <>
          HR admin that&apos;s accurate,{" "}
          <span className="text-brand-600">confidential and on time.</span>
        </>
      }
      subtitle="We take the repetitive HR and payroll administration off your managers' desks — employee records, onboarding paperwork, attendance and payroll inputs — handled carefully and kept confidential."
      highlights={[
        "Employee records and HR database upkeep",
        "Recruitment coordination and scheduling",
        "Onboarding and offboarding documentation",
        "Attendance, leave and timesheet administration",
        "Payroll inputs and HR reporting",
      ]}
      overview={{
        heading: "Your people data, properly looked after.",
        body: "HR administration touches some of the most sensitive data in your business. We work only within the access you grant, keep records consistent, and make sure every payroll cycle starts from clean, verified inputs.",
        points: [
          "Access limited to the people and systems that need it",
          "Checklists for every joiner and leaver",
          "Payroll inputs verified before every cycle",
          "Regular HR and headcount reporting",
        ],
      }}
      features={[
        {
          icon: FileText,
          title: "Employee records",
          body: "Employee files and HR database administration kept complete, current and consistent.",
        },
        {
          icon: UserPlus,
          title: "Recruitment coordination",
          body: "Job-posting administration, candidate scheduling and recruitment coordination support.",
        },
        {
          icon: UserCheck,
          title: "Onboarding & offboarding",
          body: "Joiner and leaver documentation handled to a checklist, so nothing is missed.",
        },
        {
          icon: CalendarClock,
          title: "Attendance & leave",
          body: "Attendance, leave and timesheet administration, reconciled before each payroll run.",
        },
        {
          icon: Banknote,
          title: "Payroll inputs",
          body: "Payroll inputs and payroll documentation support, ready for your payroll provider.",
        },
        {
          icon: BarChart3,
          title: "Reporting & policies",
          body: "HR reporting, headcount information, employee query coordination and handbook/policy documentation support.",
        },
      ]}
      engagement={[
        "Monthly retainer based on employee count and frequency",
        "Dedicated HR administration resource",
        "Project fee for handbook and policy documentation",
      ]}
      tools="Zoho People, your existing HRIS, or spreadsheets you already maintain."
      note="We provide HR administration support. Employment-law advice and statutory payroll filings are handled by your qualified advisers or payroll provider."
      cta={{
        title: "Spending too much time on HR paperwork?",
        body: "Tell us your headcount and what's taking up your time — we'll suggest a clear starting scope.",
      }}
    />
  );
}
