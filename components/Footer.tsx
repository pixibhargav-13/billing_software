import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import { BUSINESS_SERVICES, HEALTHCARE_SERVICES } from "@/lib/services";

const COMPANY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/our-process", label: "Our Process" },
  { href: "/security", label: "Security & Confidentiality" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-6 text-ink-500">
            Your outsourced business operations partner — healthcare revenue
            cycle, business consulting, and finance, HR and back-office support.
          </p>
        </div>

        <FooterColumn title="Healthcare" links={HEALTHCARE_SERVICES.map((s) => ({ href: s.href, label: s.title }))} />
        <FooterColumn title="Business Services" links={BUSINESS_SERVICES.map((s) => ({ href: s.href, label: s.title }))} />
        <FooterColumn title="Company" links={COMPANY_LINKS} />

        <div>
          <h4 className="font-display text-sm font-bold text-ink-900">Reach us</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-500">
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-brand-600" /> contact@acuentra.com</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-brand-600" /> Remote-first · USA & India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Acuentra. All rights reserved.</p>
          <p>
            HIPAA-aligned · Secure by design ·{" "}
            <Link href="/security" className="hover:text-brand-700">Security & confidentiality</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold text-ink-900">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-ink-500">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-brand-700">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
