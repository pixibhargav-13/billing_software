import {
  Megaphone,
  Target,
  Workflow,
  FileText,
  Search,
  Mail,
  CalendarDays,
} from "lucide-react";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Sales & Marketing Operations — Acuentra",
  description:
    "Outsourced sales and marketing operations — lead databases, CRM and pipeline administration, quotations and proposals, prospect research, campaign operations and sales reporting.",
};

export default function SalesMarketingOpsPage() {
  return (
    <ServicePage
      icon={Megaphone}
      eyebrow="Sales & Marketing Operations"
      title={
        <>
          Let your sellers sell.{" "}
          <span className="text-brand-600">We&apos;ll run the operations.</span>
        </>
      }
      subtitle="Clean lead lists, an up-to-date pipeline, proposals out the door on time and reporting you can trust — the sales and marketing admin that slows growing teams down."
      highlights={[
        "Lead and prospect database administration",
        "CRM updates and pipeline administration",
        "Quotation and proposal administration",
        "Market and prospect research",
        "Appointment coordination and sales reporting",
      ]}
      overview={{
        heading: "Sales operations support for growing teams.",
        body: "We keep the machinery behind your sales and marketing running — so your founders and sales staff spend their time in conversations, not spreadsheets.",
        points: [
          "Pipeline data your team can rely on",
          "Proposals prepared to your templates and approvals",
          "Weekly sales activity reporting",
          "Campaign work carried out within marketing and privacy laws",
        ],
      }}
      features={[
        {
          icon: Target,
          title: "Lead & prospect data",
          body: "Lead and prospect database administration, de-duplication and enrichment.",
        },
        {
          icon: Workflow,
          title: "CRM & pipeline",
          body: "CRM updates and sales-pipeline administration so every deal has a clear next step.",
        },
        {
          icon: FileText,
          title: "Quotes & proposals",
          body: "Quotation and proposal administration using your templates, pricing and approval rules.",
        },
        {
          icon: Search,
          title: "Market & prospect research",
          body: "Targeted research on markets, accounts and decision-makers to support outreach.",
        },
        {
          icon: Mail,
          title: "Campaign operations",
          body: "Email campaign operations and list hygiene, carried out in line with applicable marketing and privacy laws.",
        },
        {
          icon: CalendarDays,
          title: "Scheduling & reporting",
          body: "Appointment coordination and regular sales reporting for your leadership team.",
        },
      ]}
      engagement={[
        "Monthly retainer based on record volume and reporting needs",
        "Dedicated sales operations resource",
        "Project fee for research or database clean-ups",
      ]}
      tools="HubSpot, Zoho CRM or your existing CRM, plus your email and calendar platforms."
      cta={{
        title: "Is your pipeline data holding you back?",
        body: "Tell us about your sales process and CRM — we'll suggest where operations support helps most.",
      }}
    />
  );
}
