import {
  FolderKanban,
  Keyboard,
  FolderOpen,
  CalendarDays,
  Headphones,
  Database,
  Package,
} from "lucide-react";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Back-Office & Administration Outsourcing — Acuentra",
  description:
    "Outsourced back-office support — data entry and processing, document and records administration, CRM upkeep, order tracking and virtual administrative assistance.",
};

export default function BackOfficePage() {
  return (
    <ServicePage
      icon={FolderKanban}
      eyebrow="Back-Office & Administration"
      title={
        <>
          The admin that keeps you running —{" "}
          <span className="text-brand-600">off your plate.</span>
        </>
      }
      subtitle="Data, documents, inboxes, CRM records and orders: the daily administration every business needs, handled by a trained team that follows your procedures and reports back."
      highlights={[
        "Data entry, processing and database upkeep",
        "Document preparation, filing and records",
        "Email and calendar administration",
        "CRM data maintenance",
        "Order entry, tracking and routine reporting",
      ]}
      overview={{
        heading: "Reliable admin capacity, without hiring.",
        body: "We take over well-defined administrative workflows, document how they should run, and perform them to agreed turnaround times — with quality checks and a monthly report so you can see exactly what was done.",
        points: [
          "Clear turnaround times for every task type",
          "Work tracked in a shared task system you can see",
          "Quality sampling on data and document work",
          "Easy to start with one workflow and add more",
        ],
      }}
      features={[
        {
          icon: Keyboard,
          title: "Data entry & processing",
          body: "Data entry, data processing and database maintenance with accuracy checks.",
        },
        {
          icon: FolderOpen,
          title: "Documents & records",
          body: "Document preparation, filing, indexing, records administration and document control.",
        },
        {
          icon: CalendarDays,
          title: "Email & calendar",
          body: "Inbox and calendar administration, where you authorise it, following your rules.",
        },
        {
          icon: Headphones,
          title: "Virtual admin assistance",
          body: "Day-to-day administrative assistance and business coordination for founders and managers.",
        },
        {
          icon: Database,
          title: "CRM upkeep",
          body: "CRM data maintenance and customer-record updates, so your pipeline data stays trustworthy.",
        },
        {
          icon: Package,
          title: "Orders & reporting",
          body: "Order entry, order tracking and routine operational reporting.",
        },
      ]}
      engagement={[
        "Monthly retainer based on hours, task variety and turnaround",
        "Dedicated administrative resource",
        "Per-transaction pricing for high-volume data work",
      ]}
      tools="Google Workspace or Microsoft 365, HubSpot or Zoho CRM, and ClickUp or Asana for task tracking — or your existing tools."
      cta={{
        title: "Drowning in admin?",
        body: "Pick one workflow to hand off first. We'll document it, run it, and show you the results.",
      }}
    />
  );
}
