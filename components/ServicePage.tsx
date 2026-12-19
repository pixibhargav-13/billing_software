import Link from "next/link";
import { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  Info,
  LineChart,
  PlayCircle,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import FeatureGrid, { type Feature } from "@/components/FeatureGrid";
import CTA from "@/components/CTA";

/**
 * Shared layout for the business consulting & outsourcing service pages.
 * Content comes from the business blueprint (service portfolio, delivery
 * model and pricing bases); each page only supplies its own copy.
 */
export type ServicePageProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  /** Short checklist shown in the hero panel. */
  highlights: string[];
  overview: { heading: string; body: string; points: string[] };
  /** "What we handle" cards. */
  features: Feature[];
  /** How clients can engage and be billed for this service. */
  engagement: string[];
  /** Tools we commonly work in (client's own systems are always an option). */
  tools?: string;
  /** Scope boundary shown as a callout, e.g. regulated work. */
  note?: string;
  cta: { title: string; body: string };
};

const DELIVERY_STEPS = [
  {
    icon: ClipboardList,
    t: "Assess",
    b: "We learn your current process, volumes, tools and pain points before proposing anything.",
  },
  {
    icon: FileText,
    t: "Design & document",
    b: "Scope, service levels and SOPs are agreed in writing, then tested and signed off with you.",
  },
  {
    icon: PlayCircle,
    t: "Execute",
    b: "Our team performs only the agreed tasks, in approved systems, with maker-checker quality reviews.",
  },
  {
    icon: LineChart,
    t: "Report & improve",
    b: "Monthly performance reports and service reviews, with improvements proposed as we learn.",
  },
];

export default function ServicePage({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  highlights,
  overview,
  features,
  engagement,
  tools,
  note,
  cta,
}: ServicePageProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        aside={
          <div className="card p-6 shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-soft">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                  At a glance
                </p>
                <p className="font-display text-lg font-bold text-ink-900">
                  What&apos;s included
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-ink-700">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn-primary mt-8 w-full">
              Talk to us about this <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:items-start">
          <div>
            <span className="eyebrow">Service overview</span>
            <h2 className="h-section mt-4">{overview.heading}</h2>
            <p className="mt-5 text-ink-500">{overview.body}</p>
            <ul className="mt-6 space-y-3 text-sm text-ink-700">
              {overview.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5 sm:p-6">
              <h3 className="font-display text-base font-bold text-ink-900">
                Ways to engage
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                {engagement.map((e) => (
                  <li key={e} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-5 text-ink-500">
                Every proposal states the hours or capacity, volumes, turnaround
                times, exclusions and the rate for any additional work — no
                open-ended bundles.
              </p>
            </div>

            {tools && (
              <div className="card">
                <h3 className="font-display text-base font-bold text-ink-900">
                  Tools we work in
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-500">{tools}</p>
              </div>
            )}

            {note && (
              <div className="flex items-start gap-3 rounded-2xl border border-accent-500/30 bg-accent-500/5 p-5 sm:p-6">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                <p className="text-sm leading-6 text-ink-700">{note}</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">What we handle</span>
          <h2 className="h-section mt-4">Clearly scoped, fully documented.</h2>
        </div>
        <FeatureGrid items={features} />
      </Section>

      <Section>
        <div className="mb-8 flex flex-col sm:mb-10 gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">How we deliver</span>
            <h2 className="h-section mt-4">The same disciplined process, every engagement.</h2>
          </div>
          <Link
            href="/our-process"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            See our full process <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {DELIVERY_STEPS.map(({ icon: StepIcon, t, b }, i) => (
            <div key={t} className="card">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <StepIcon className="h-5 w-5" />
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

      <CTA
        title={cta.title}
        body={cta.body}
        primary={{ href: "/contact", label: "Book a discovery call" }}
        secondary={{ href: "/security", label: "Security & confidentiality" }}
      />
    </>
  );
}
