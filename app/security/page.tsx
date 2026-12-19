import {
  Fingerprint,
  Lock,
  KeyRound,
  HardDrive,
  GraduationCap,
  ShieldAlert,
  ServerCog,
  Users,
  FileSignature,
  CheckCircle2,
  Scale,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";
import FeatureGrid from "@/components/FeatureGrid";
import CTA from "@/components/CTA";
import securityHeroImg from "@/app/assets/Hero/240_F_1914538617_UhsQEh9LbnecnQt6OxhhWRe8qag0za5Y.jpg";

export const metadata = {
  title: "Security & Confidentiality — Acuentra",
  description:
    "How Acuentra protects client data — access controls, encryption, staff training, incident response, and the agreements we put in place before work begins.",
};

const AGREEMENTS = [
  { t: "Master Services Agreement (MSA)", b: "The overall legal and commercial relationship." },
  { t: "Statement of Work (SOW)", b: "The specific services, scope, deliverables, fees and timelines." },
  { t: "Service Level Agreement (SLA)", b: "Measurable service standards, reporting and escalation." },
  { t: "Non-Disclosure Agreement (NDA)", b: "Protection for your confidential business information." },
  { t: "Data Processing Agreement (DPA)", b: "Who does what with personal data, where data-protection law applies." },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & Confidentiality"
        title={
          <>
            Your data is{" "}
            <span className="text-brand-600">your business.</span> We treat it that way.
          </>
        }
        subtitle="Outsourcing means trusting us with financial records, employee data and — for healthcare clients — patient information. Here's how we protect it."
        image={securityHeroImg}
      />

      <Section>
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="eyebrow">Our security baseline</span>
          <h2 className="h-section mt-4">Controls in place on every account.</h2>
        </div>
        <FeatureGrid
          items={[
            { icon: Fingerprint, title: "Unique accounts & MFA", body: "Every team member has their own login, protected by multi-factor authentication. No shared accounts." },
            { icon: Users, title: "Least-privilege access", body: "Role-based access limited to what each task needs, with client environments kept separate." },
            { icon: Lock, title: "Encryption & secure transfer", body: "Approved encrypted storage and secure file-transfer methods — never email attachments of sensitive data." },
            { icon: KeyRound, title: "Managed credentials", body: "Passwords are shared through a password manager, never by email or chat, and revoked promptly." },
            { icon: HardDrive, title: "Logs, backups & recovery", body: "Access logs, backups and documented recovery procedures, supported by a business continuity plan." },
            { icon: GraduationCap, title: "Trained, accountable staff", body: "Confidentiality and acceptable-use terms for every employee, plus training on phishing and personal data." },
            { icon: ShieldAlert, title: "Incident response", body: "Defined retention, deletion, incident-response and breach-escalation procedures." },
            { icon: ServerCog, title: "Vetted vendors", body: "Subcontractors and software providers are reviewed before they can touch client data." },
          ]}
        />
      </Section>

      <Section className="bg-white">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Agreed in writing</span>
            <h2 className="h-section mt-4">The paperwork comes before the work.</h2>
            <p className="mt-5 text-ink-500">
              Before we access any system or data, the contract, data-processing
              terms, access controls and service levels are agreed. Depending on
              the engagement, that includes:
            </p>
          </div>
          <div className="space-y-3">
            {AGREEMENTS.map(({ t, b }) => (
              <div key={t} className="card flex items-start gap-3 p-4">
                <FileSignature className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">{t}</p>
                  <p className="mt-0.5 text-sm text-ink-500">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Privacy & compliance</span>
            <h2 className="h-section mt-4">Built around the rules that apply to you.</h2>
          </div>
          <ul className="space-y-3 text-sm text-ink-700">
            {[
              "HIPAA-aligned workflows for healthcare clients handling patient information",
              "GDPR and UK GDPR considered where they apply, including our role as a data processor",
              "Applicable US state privacy laws and sector rules reviewed for each engagement",
              "Responsibilities for notices, consents, records and regulatory communications agreed up front",
              "Regulated work — statutory accounting, tax, audit and legal advice — handled by qualified, licensed professionals",
            ].map((p) => (
              <li key={p} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/60 p-6">
          <Scale className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
          <p className="text-sm leading-6 text-ink-700">
            <span className="font-semibold text-ink-900">Straight talk on certifications:</span>{" "}
            our controls follow recognised good practice, and we&apos;ll tell you
            exactly which formal certifications we hold. We will never claim one
            we haven&apos;t been awarded.
          </p>
        </div>
      </Section>

      <CTA
        title="Have a security questionnaire?"
        body="Send it over. We'll answer it plainly and walk you through how your data would be handled."
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/our-process", label: "See our process" }}
      />
    </>
  );
}
