import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ClipboardCheck,
  Sparkles,
  ShieldCheck,
  Workflow,
  Layers,
  LineChart,
  Puzzle,
} from "lucide-react";
import { BUSINESS_SERVICES, HEALTHCARE_SERVICES } from "@/lib/services";
import { Section } from "@/components/Section";
import FeatureGrid from "@/components/FeatureGrid";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import HeroSlideshow from "@/components/HeroSlideshow";
import medicalBillerImg from "@/app/assets/istockphoto-1428073601-612x612.jpg";
import virtualStaffingImg from "@/app/assets/nurse-typing-computer-keyboard-consultation.jpg";
import rcmCardImg from "@/app/assets/240_F_2006099263_IzS0Jp9P0oJLyYZ3heQ7QNifglMS4bQr.jpg";
import whyAcuentraImg from "@/app/assets/Hero/istockphoto-2170299538-612x612.jpg";
import heroInvoiceImg from "@/app/assets/medical-invoice-document-form-patient-concept.jpg";
import heroTeamImg from "@/app/assets/images.jpg";

const HERO_SLIDES = [
  { src: virtualStaffingImg, alt: "Nurse managing patient records and scheduling on-screen" },
  { src: heroInvoiceImg, alt: "Reviewing a medical invoice and payment on a tablet" },
  { src: medicalBillerImg, alt: "Biller working claims with a calculator, laptop, and stethoscope nearby" },
  { src: heroTeamImg, alt: "Clinical staff reviewing patient data together" },
];

const SPECIALTIES = [
  "Primary Care",
  "Cardiology",
  "Orthopedics",
  "Behavioral Health",
  "Pediatrics",
  "Professional Services",
  "Marketing Agencies",
  "IT & Software",
  "Trading & Distribution",
  "E-commerce",
  "Real Estate",
  "Recruitment",
  "Radiology",
  "Dermatology",
  "Urgent Care",
  "Physical Therapy",
];

const HEALTHCARE_CARD_IMAGES: Record<string, typeof medicalBillerImg> = {
  "/medical-biller": medicalBillerImg,
  "/revenue-cycle-management": rcmCardImg,
  "/virtual-staffing": virtualStaffingImg,
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="hero-aura absolute inset-0" />
        <div className="dot-bg absolute inset-0 opacity-50" />
        <div className="container-x relative grid items-center gap-10 py-10 sm:gap-12 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> Your outsourced business operations partner
            </span>
            <h1 className="h-display mt-4 sm:mt-5">
              Simplify, streamline and{" "}
              <span className="text-brand-600">scale</span> your operations.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink-500 sm:mt-5 sm:text-lg">
              Acuentra combines consulting with dependable outsourced
              operations. We run medical billing and revenue cycle management
              for healthcare practices, and consulting, finance, HR and
              back-office support for growing businesses — documented, secure
              and measured.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/contact" className="btn-primary">
                Get a free assessment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#services" className="btn-ghost">
                Explore our services
              </Link>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-2 text-sm min-[360px]:gap-2.5 sm:mt-10 sm:gap-4">
              {[
                ["1 day", "Response to every enquiry"],
                ["SOP-led", "Documented delivery"],
                ["Monthly", "Performance reviews"],
              ].map(([num, label]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-card transition-all min-[360px]:p-3 sm:p-4 duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft">
                  <div className="font-display text-base font-extrabold leading-tight text-brand-700 min-[360px]:text-lg sm:text-2xl">
                    {num}
                  </div>
                  <div className="mt-1 hyphens-auto text-[0.625rem] font-medium leading-4 text-ink-500 min-[360px]:text-[0.6875rem] sm:text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 -z-10 sm:-inset-6 rounded-3xl bg-brand-100/70 blur-2xl" />
            <div className="media-frame">
              <HeroSlideshow slides={HERO_SLIDES} />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR — scrolling ticker */}
      <div className="border-y border-slate-200 bg-white py-5 sm:py-6">
        <div className="container-x">
          <span className="mb-4 block text-center text-sm font-semibold text-ink-700 sm:text-left">
            Industries & specialties we support
          </span>
        </div>
        <div className="marquee">
          <div className="marquee__track gap-3 pl-3">
            {[...SPECIALTIES, ...SPECIALTIES].map((s, i) => (
              <span
                key={`${s}-${i}`}
                aria-hidden={i >= SPECIALTIES.length ? true : undefined}
                className="flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-ink-600"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <Section id="services">
        <Reveal className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">What we do</span>
          <h2 className="h-section mt-4">
            Two divisions. One team that integrates with yours.
          </h2>
          <p className="mt-4 text-ink-500">
            Outsource one process or combine several. We can design the
            process, document it, and run it for you — under agreed scope and
            service levels.
          </p>
        </Reveal>

        <h3 className="mb-5 font-display text-lg font-bold text-ink-900">
          Healthcare operations
        </h3>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {HEALTHCARE_SERVICES.map((s) => ({
            ...s,
            body: s.short,
            img: HEALTHCARE_CARD_IMAGES[s.href],
          })).map((s, i) => (
            <Reveal key={s.href} delay={i * 120} className="h-full">
            <Link
              href={s.href}
              className="card group block h-full overflow-hidden p-0 transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="img-fade relative h-40 overflow-hidden sm:h-44">
                <Image
                  src={s.img}
                  alt=""
                  width={900}
                  height={600}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white/95 text-brand-700 shadow-card">
                  <s.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-500">{s.body}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>

        <h3 className="mb-5 mt-12 font-display sm:mt-14 text-lg font-bold text-ink-900">
          Business consulting & outsourcing
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
          {BUSINESS_SERVICES.map((s, i) => (
            <Reveal key={s.href} delay={i * 80} className="h-full">
              <Link
                href={s.href}
                className="card group flex h-full flex-col transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
                  <s.icon className="h-5 w-5" />
                </span>
                <h4 className="mt-4 font-display text-base font-bold text-ink-900 sm:mt-5">
                  {s.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-ink-500">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHY ACUENTRA */}
      <Section className="bg-white">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-brand-50 blur-xl" />
            <Image
              src={whyAcuentraImg}
              alt="Clinician reviewing revenue cycle dashboards across multiple screens"
              width={1100}
              height={900}
              className="img-fade max-h-80 w-full rounded-3xl border border-white object-cover shadow-card sm:max-h-[28rem] lg:max-h-none"
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Why Acuentra</span>
            <h2 className="h-section mt-4">
              Consulting and execution from one partner — methodical,
              measurable, and secure.
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                {
                  icon: Layers,
                  title: "Integrated services",
                  body:
                    "Consulting, process design and day-to-day execution through one provider — no hand-offs between vendors.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Process-led delivery",
                  body:
                    "Documented SOPs, defined responsibilities, maker-checker quality reviews and measurable KPIs.",
                },
                {
                  icon: Puzzle,
                  title: "Flexible, right-sized engagement",
                  body:
                    "Practical solutions for businesses with limited in-house capacity. Outsource one process or combine several.",
                },
                {
                  icon: ShieldCheck,
                  title: "Security & compliance first",
                  body:
                    "Least-privilege access, MFA and encrypted transfer on every account, plus HIPAA-aligned workflows for healthcare.",
                },
                {
                  icon: Workflow,
                  title: "Works in your tools",
                  body:
                    "Your PM/EHR, Xero or QuickBooks, HubSpot or Zoho — we work where you already work.",
                },
              ].map((it) => (
                <li key={it.title} className="flex gap-3.5 sm:gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold text-ink-900">
                      {it.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-ink-500">
                      {it.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* PROCESS */}
      <Section>
        <Reveal className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">How we work</span>
          <h2 className="h-section mt-4">
            A clear on-ramp, documented at every step.
          </h2>
        </Reveal>
        <FeatureGrid
          items={[
            { icon: ClipboardCheck, title: "1. Discover & assess", body: "We map your current process, volumes, tools and pain points to find the fastest wins." },
            { icon: Workflow, title: "2. Design & transition", body: "Scope and service levels agreed in writing, SOPs documented, the process tested and signed off." },
            { icon: LineChart, title: "3. Execute, report & improve", body: "Quality-checked delivery, KPI tracking, monthly reviews and continuous improvement." },
          ]}
        />
        <div className="mt-8">
          <Link
            href="/our-process"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            See our full process <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CTA
        title="Ready to simplify your operations?"
        body="Talk to an Acuentra specialist about the process you'd like to fix or hand off."
        secondary={{ href: "/our-process", label: "See how we work" }}
      />
    </>
  );
}
