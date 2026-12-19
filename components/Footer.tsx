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
    <footer className="mt-16 border-t border-slate-200 bg-white sm:mt-24">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:gap-10 sm:py-14 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-ink-500">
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
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> <a href="mailto:contact@acuentra.com" className="break-all hover:text-brand-700">contact@acuentra.com</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> Remote-first · USA & India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center text-xs sm:text-left text-ink-400 sm:flex-row">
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
      <ul className="mt-4 space-y-3 text-sm text-ink-500 sm:space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-brand-700">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
