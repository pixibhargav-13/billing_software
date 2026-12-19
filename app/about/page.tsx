import Image from "next/image";
import {
  Heart,
  Compass,
  Sparkles,
  ShieldCheck,
  Users,
  Globe,
  Award,
  HandHeart,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import FeatureGrid from "@/components/FeatureGrid";
import CTA from "@/components/CTA";
import aboutHeroImg from "@/app/assets/Hero/240_F_1785154202_HTbut8dDkTFikRrtxbLqJHhCbtUfFrs5.jpg";
import aboutTeamImg from "@/app/assets/240_F_877469380_rHZHvtIkZl5c9sxRVjsPy8dTecTz4vZp.jpg";
import aboutSpecialistsImg from "@/app/assets/photo-1721453280350-605005546346.avif";

export const metadata = {
  title: "About Us — Acuentra",
  description:
    "Acuentra is a remote-first business operations partner — healthcare billing and RCM, plus consulting, finance, HR and back-office support for growing businesses.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Acuentra"
        title={
          <>
            People-first business operations,{" "}
            <span className="text-brand-600">delivered remotely.</span>
          </>
        }
        subtitle="We started Acuentra to give independent practices and growing businesses the operational backbone that large organisations take for granted — clean revenue cycles, accurate books, organised HR and reliable admin — without building every function in-house."
        image={aboutHeroImg}
      />

      <Section>
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="h-section mt-4">
              Great businesses deserve great operations.
            </h2>
            <p className="mt-5 text-ink-500">
              Acuentra was founded by operators who watched too many good
              practices and growing businesses lose time and money to the same
              problem: denied claims nobody followed up, invoices nobody
              chased, records nobody kept current. The problem was never the
              people doing the core work — it was the operational layer
              underneath them.
            </p>
            <p className="mt-4 text-ink-500">
              Today we&apos;re a remote-first team supporting healthcare
              practices with billing, revenue cycle management and virtual
              staff — and small and medium-sized businesses with consulting,
              finance, HR and back-office operations. We can diagnose a
              process, redesign it, and then run it for you. Every engagement
              is built on three principles: accuracy, transparency, and
              accountability.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-brand-50 blur-xl" />
            <Image
              src={aboutTeamImg}
              alt="Team at work"
              width={1100}
              height={800}
              className="img-fade max-h-80 w-full rounded-3xl border border-white object-cover shadow-card sm:max-h-[28rem] lg:max-h-none"
            />
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3 lg:gap-10">
          <div className="card">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Compass className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink-900 sm:mt-5 sm:text-xl">
              Our mission
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink-500">
              To help practices and growing businesses simplify, streamline and
              scale their operations — accurately, securely, and compliantly.
            </p>
          </div>
          <div className="card">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink-900 sm:mt-5 sm:text-xl">
              Our vision
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink-500">
              To be the trusted outsourced operations partner for independent
              practices and SMEs — not just a supplier of individual tasks.
            </p>
          </div>
          <div className="card">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Heart className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink-900 sm:mt-5 sm:text-xl">
              Our promise
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink-500">
              Transparent reporting, measurable outcomes, and a partnership that
              feels like an extension of your team — not a faceless vendor.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">Our values</span>
          <h2 className="h-section mt-4">What we hold ourselves to.</h2>
        </div>
        <FeatureGrid
          items={[
            { icon: Globe, title: "Remote-first", body: "Top talent isn't bound by geography. We bring the best people to your team, wherever they are." },
            { icon: Users, title: "Operate as one team", body: "We embed into your workflows, your tools, and your culture — invisible but indispensable." },
            { icon: Award, title: "Pursue accuracy", body: "Clean claims, clean books, clean reports. Quality is everyone's job, every day." },
            { icon: ShieldCheck, title: "Compliance-first", body: "HIPAA, data-protection law, payer rules and your policies are non-negotiable — by design, not by exception." },
            { icon: HandHeart, title: "Respect people's data", body: "Behind every claim is a patient and behind every record is a person. We handle both with care and discretion." },
            { icon: Sparkles, title: "Continuously improve", body: "Every exception is a lesson. Every report drives the next improvement cycle." },
          ]}
        />
      </Section>

      <Section className="bg-white">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent-500/10 blur-xl" />
            <Image
              src={aboutSpecialistsImg}
              alt="Certified specialists"
              width={1100}
              height={900}
              className="img-fade max-h-80 w-full rounded-3xl border border-white object-cover shadow-card sm:max-h-[28rem] lg:max-h-none"
            />
          </div>
          <div>
            <span className="eyebrow">Our people</span>
            <h2 className="h-section mt-4">
              Specialists. Process obsessives. Real partners.
            </h2>
            <p className="mt-5 text-ink-500">
              Healthcare accounts are staffed by trained medical billers,
              coders, RCM analysts and virtual healthcare assistants. Business
              accounts are run by cross-trained finance and operations
              executives, with process and quality coordination on every
              engagement. Critical processes always have a documented backup,
              and specialist legal, tax and accounting work goes to qualified
              professionals.
            </p>
          </div>
        </div>
      </Section>

      <CTA
        title="Want to see if we're the right fit?"
        body="Book a 20-minute discovery call. No commitment — just a clear assessment of where your operations can do better."
      />
    </>
  );
}
