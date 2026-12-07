import {
  Briefcase,
  ClipboardList,
  Workflow,
  RefreshCw,
  FileText,
  Network,
  Search,
} from "lucide-react";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Business Consulting — Acuentra",
  description:
    "Business assessments, process mapping and improvement, SOP development, KPI frameworks and outsourcing feasibility for small and medium-sized businesses.",
};

export default function BusinessConsultingPage() {
  return (
    <ServicePage
      icon={Briefcase}
      eyebrow="Business Consulting & Advisory"
      title={
        <>
          Fix the process first.{" "}
          <span className="text-brand-600">Then make it run.</span>
        </>
      }
      subtitle="We help small and medium-sized businesses see where their operations leak time and money, redesign the workflows, and document them so they run the same way every time — whether your team runs them or we do."
      highlights={[
        "Business and process assessments",
        "Process mapping and workflow redesign",
        "SOPs, process manuals and work instructions",
        "Role definitions and responsibility matrices",
        "KPI design and management reporting",
        "Outsourcing feasibility and cost-benefit analysis",
      ]}
      overview={{
        heading: "Practical, right-sized advice — not a slide deck.",
        body: "Our consulting work is built for businesses with limited internal capacity. We diagnose what's actually happening, recommend changes you can realistically adopt, and hand over documentation your team can use on day one. If it makes sense, we can then run the improved process for you.",
        points: [
          "Clear findings tied to your real volumes and pain points",
          "Recommendations sized to an SME, not a corporation",
          "Every deliverable documented and handed over",
          "Option to move straight into managed execution",
        ],
      }}
      features={[
        {
          icon: ClipboardList,
          title: "Assessment & planning",
          body: "Business assessments, business planning and growth-strategy support grounded in how you operate today.",
        },
        {
          icon: Workflow,
          title: "Process mapping & improvement",
          body: "Map current workflows, find bottlenecks and hand-off gaps, and design a simpler future state.",
        },
        {
          icon: RefreshCw,
          title: "Reengineering & restructuring",
          body: "Business process reengineering and operational restructuring where incremental fixes aren't enough.",
        },
        {
          icon: FileText,
          title: "SOPs & process manuals",
          body: "Standard operating procedures, policies and work instructions written so anyone can follow them.",
        },
        {
          icon: Network,
          title: "Structure, roles & KPIs",
          body: "Organisation structure, role definitions, responsibility matrices, KPI dashboards and reporting frameworks.",
        },
        {
          icon: Search,
          title: "Research & feasibility",
          body: "Market and competitor research, plus outsourcing feasibility and cost-benefit analysis before you commit.",
        },
      ]}
      engagement={[
        "Fixed project fee for assessments and redesign work",
        "Time-based fee with an agreed cap",
        "Per process or per SOP deliverable",
        "Ongoing advisory retainer",
      ]}
      cta={{
        title: "Not sure where your operations leak?",
        body: "Start with a tightly scoped process assessment — you'll get a clear map of what to fix first.",
      }}
    />
  );
}
