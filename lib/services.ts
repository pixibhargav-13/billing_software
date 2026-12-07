import type { LucideIcon } from "lucide-react";
import {
  ReceiptText,
  HeartPulse,
  Users,
  Briefcase,
  Calculator,
  UserCog,
  FolderKanban,
  Megaphone,
} from "lucide-react";

export type ServiceLink = {
  href: string;
  title: string;
  /** One-line description used in menus, cards and the footer. */
  short: string;
  icon: LucideIcon;
};

/** Healthcare operations division — medical practices. */
export const HEALTHCARE_SERVICES: ServiceLink[] = [
  {
    href: "/medical-biller",
    title: "Medical Billing",
    short: "Charge entry, claims submission, denials and follow-up.",
    icon: ReceiptText,
  },
  {
    href: "/revenue-cycle-management",
    title: "Revenue Cycle Management",
    short: "End-to-end RCM, from eligibility to reconciliation.",
    icon: HeartPulse,
  },
  {
    href: "/virtual-staffing",
    title: "Virtual Healthcare Staffing",
    short: "Remote assistants, receptionists, scribes and records staff.",
    icon: Users,
  },
];

/** Business consulting & outsourcing division — SMEs (per the business blueprint). */
export const BUSINESS_SERVICES: ServiceLink[] = [
  {
    href: "/business-consulting",
    title: "Business Consulting",
    short: "Process assessments, workflow improvement and SOPs.",
    icon: Briefcase,
  },
  {
    href: "/finance-accounting",
    title: "Finance & Accounting",
    short: "Bookkeeping, payables, receivables, reconciliations and MIS.",
    icon: Calculator,
  },
  {
    href: "/hr-payroll",
    title: "HR & Payroll Administration",
    short: "Employee records, onboarding, attendance and payroll inputs.",
    icon: UserCog,
  },
  {
    href: "/back-office",
    title: "Back-Office & Administration",
    short: "Data, documents, CRM upkeep and virtual admin support.",
    icon: FolderKanban,
  },
  {
    href: "/sales-marketing-operations",
    title: "Sales & Marketing Operations",
    short: "Lead databases, CRM pipelines, proposals and reporting.",
    icon: Megaphone,
  },
];

/** Options shown in the contact form's "What can we help with?" selector. */
export const CONTACT_SERVICE_OPTIONS = [
  ...HEALTHCARE_SERVICES.map((s) => s.title),
  ...BUSINESS_SERVICES.map((s) => s.title),
  "Not sure yet",
];
