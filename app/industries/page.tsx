import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  HeartPulse,
  Home,
  Palette,
  ShoppingCart,
  Truck,
  UserPlus,
  Briefcase,
  Layers,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import CTA from "@/components/CTA";
import industriesHeroImg from "@/app/assets/240_F_2006099263_IzS0Jp9P0oJLyYZ3heQ7QNifglMS4bQr.jpg";

export const metadata = {
  title: "Industries We Serve — Acuentra",
  description:
    "Acuentra supports healthcare practices and small and medium-sized businesses across professional services, agencies, IT, trading, e-commerce, real estate and recruitment.",
};

const INDUSTRIES = [
  {
    icon: HeartPulse,
    title: "Healthcare practices",
    body: "Independent and group practices across primary care and specialty medicine.",
    services: "Medical billing, revenue cycle management, virtual healthcare staff",
    href: "/revenue-cycle-management",
  },
  {
    icon: Briefcase,
    title: "Consulting & professional services",
    body: "Firms whose people should be billing clients, not chasing admin.",
    services: "Bookkeeping, invoicing and receivables, document control",
    href: "/finance-accounting",
  },
  {
    icon: Palette,
    title: "Marketing & creative agencies",
    body: "Agencies juggling many clients, projects and freelancers.",
    services: "Finance operations, HR administration, CRM upkeep",
    href: "/back-office",
  },
  {
    icon: Code2,
    title: "IT & software businesses",
    body: "Growing tech teams that need operations to keep pace with hiring.",
    services: "HR administration, onboarding, sales operations",
    href: "/hr-payroll",
  },
  {
    icon: Truck,
    title: "Trading, distribution & wholesale",
    body: "High-volume order, invoice and vendor workflows.",
    services: "Accounts payable, order entry and tracking, MIS reporting",
    href: "/finance-accounting",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    body: "Online sellers with fast-moving orders, refunds and reconciliations.",
    services: "Order and data processing, reconciliations, customer-record upkeep",
    href: "/back-office",
  },
  {
    icon: Home,
    title: "Real estate & property services",
    body: "Agencies and property managers with document-heavy processes.",
    services: "Document administration, CRM upkeep, receivables follow-up",
    href: "/back-office",
  },
  {
    icon: UserPlus,
    title: "Recruitment agencies",
    body: "Agencies managing candidate pipelines and placements at volume.",
    services: "Candidate scheduling, records administration, invoicing",
    href: "/hr-payroll",
  },
  {
    icon: Layers,
    title: "Other growing SMEs",
    body: "Any business with repeatable back-office work and limited in-house capacity.",
    services: "Start with a process assessment",
    href: "/business-consulting",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title={
          <>
            Built for practices and{" "}
            <span className="text-brand-600">growing businesses.</span>
          </>
        }
        subtitle="We work best with organisations that have recurring administrative, finance, HR or revenue-cycle workloads — and not enough in-house capacity to run them as well as they'd like."
        image={industriesHeroImg}
      />

      <Section>
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">Who we help</span>
          <h2 className="h-section mt-4">Industries we support.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {INDUSTRIES.map(({ icon: Icon, title, body, services, href }) => (
            <Link
              key={title}
              href={href}
              className="card group flex flex-col transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">{body}</p>
              <p className="mt-4 border-t border-slate-100 pt-4 text-xs font-medium leading-5 text-ink-700">
                <span className="text-brand-700">Typical support:</span> {services}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700">
                Learn more <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">A good fit</span>
            <h2 className="h-section mt-4">Who we work best with.</h2>
            <p className="mt-5 text-ink-500">
              There&apos;s no strict size rule — but these are the businesses
              that tend to get the most from working with us.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-ink-700">
            {[
              "Established SMEs, growing startups and professional-service firms — typically around 5 to 100 people",
              "Recurring administrative, finance, HR or revenue-cycle workloads",
              "Limited specialist or back-office capacity, or workflows that need improving",
              "A founder, owner, CEO, COO, CFO or operations lead who wants one accountable partner",
              "Open to monthly support, a defined project, or both",
            ].map((p) => (
              <li key={p} className="card flex items-start gap-3 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col items-stretch gap-5 rounded-2xl border border-brand-100 bg-brand-50/60 p-6 sm:flex-row sm:p-8 sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-brand-100">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-ink-900">
                Don&apos;t see your industry?
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                If your business has repeatable back-office work, we can probably help. Tell us how it runs today.
              </p>
            </div>
          </div>
          <Link href="/contact" className="btn-primary w-full shrink-0 sm:w-auto">
            Talk to us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CTA
        title="Let's look at your operations together."
        body="A short discovery call is enough to tell whether — and where — we can help."
        secondary={{ href: "/our-process", label: "See how we work" }}
      />
    </>
  );
}
