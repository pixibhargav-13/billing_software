import {
  Search,
  ClipboardList,
  PencilRuler,
  KeyRound,
  Workflow,
  PlayCircle,
  ShieldCheck,
  LineChart,
  CheckCircle2,
  FileText,
  CalendarRange,
  Users,
  Gauge,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import CTA from "@/components/CTA";
import processHeroImg from "@/app/assets/240_F_877469380_rHZHvtIkZl5c9sxRVjsPy8dTecTz4vZp.jpg";

export const metadata = {
  title: "Our Process — Acuentra",
  description:
    "How Acuentra engagements run — from discovery and assessment through documented transition, quality-assured execution and monthly reporting.",
};

const LIFECYCLE = [
  { icon: Search, t: "Discovery", b: "A conversation about your business, your goals and the processes you'd like help with." },
  { icon: ClipboardList, t: "Assessment", b: "We study your current process, systems, volumes, pain points and constraints." },
  { icon: PencilRuler, t: "Solution design", b: "Scope, deliverables, exclusions, timelines, responsibilities, pricing and service levels — agreed in writing." },
  { icon: KeyRound, t: "Onboarding", b: "Agreements signed, authorised access set up, documentation collected and communication channels agreed." },
  { icon: Workflow, t: "Transition", b: "Workflows mapped, SOPs documented, staff trained and the process tested before you sign off." },
  { icon: PlayCircle, t: "Execution", b: "We perform only the agreed tasks, using approved systems and documented procedures." },
  { icon: ShieldCheck, t: "Quality assurance", b: "Outputs reviewed, exceptions resolved, KPIs monitored and corrective actions recorded." },
  { icon: LineChart, t: "Reporting & improvement", b: "Periodic reports, service reviews and agreed improvements — every month." },
];

const DELIVERABLES = [
  "Onboarding checklist and requirements register",
  "Process map and approved SOPs",
  "Master Services Agreement, Statement of Work and Service Level Agreement, as applicable",
  "Roles and responsibility matrix",
  "Process execution and exception reports",
  "Quality assurance and issue register",
  "Monthly performance report and review meeting",
  "Data return, retention and deletion confirmation if the engagement ends",
];

const MODELS = [
  { icon: FileText, t: "Fixed-fee projects", b: "Assessments, process mapping and SOP development, priced per project or deliverable." },
  { icon: CalendarRange, t: "Monthly retainers", b: "Ongoing finance, HR, admin or billing support based on agreed scope and volume." },
  { icon: Users, t: "Dedicated capacity", b: "A dedicated team member working within your processes for a monthly fee." },
  { icon: Gauge, t: "Transaction-based", b: "Per-transaction or volume-band pricing, with clear rules for exceptions." },
];

export default function OurProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title={
          <>
            Documented, measured,{" "}
            <span className="text-brand-600">and agreed up front.</span>
          </>
        }
        subtitle="Every engagement — healthcare or business operations — follows the same lifecycle. You always know what we're doing, how it's checked, and how it's reported."
        image={processHeroImg}
      />

      <Section>
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">The engagement lifecycle</span>
          <h2 className="h-section mt-4">Eight steps from first call to steady state.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {LIFECYCLE.map(({ icon: Icon, t, b }, i) => (
            <div key={t} className="card">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-extrabold text-brand-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-bold text-ink-900">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">What you receive</span>
            <h2 className="h-section mt-4">Standard deliverables on every engagement.</h2>
            <p className="mt-5 text-ink-500">
              Nothing lives only in someone&apos;s head. These documents are
              yours, and they make the service auditable, transferable and easy
              to review.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-ink-700">
            {DELIVERABLES.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">Ways to engage</span>
          <h2 className="h-section mt-4">Pricing that matches the work.</h2>
          <p className="mt-4 text-ink-500">
            Start with one process or combine several. Every proposal spells out
            hours or capacity, volumes, turnaround times, working days,
            exclusions, your responsibilities and the rate for additional work.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {MODELS.map(({ icon: Icon, t, b }) => (
            <div key={t} className="card">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-ink-900">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">{b}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-500">
          New clients can usually start with a paid diagnostic or a tightly
          scoped pilot before committing to an ongoing service.
        </p>
      </Section>

      <CTA
        title="Ready for step one?"
        body="Book a discovery call and tell us which process you'd like to fix or hand off."
        secondary={{ href: "/security", label: "Security & confidentiality" }}
      />
    </>
  );
}
