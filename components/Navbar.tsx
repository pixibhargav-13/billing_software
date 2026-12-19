"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import {
  BUSINESS_SERVICES,
  HEALTHCARE_SERVICES,
  type ServiceLink,
} from "@/lib/services";

type NavItem =
  | { kind: "link"; href: string; label: string }
  | { kind: "menu"; id: string; label: string; items: ServiceLink[] };

const NAV: NavItem[] = [
  { kind: "link", href: "/", label: "Home" },
  { kind: "link", href: "/about", label: "About Us" },
  { kind: "menu", id: "healthcare", label: "Healthcare", items: HEALTHCARE_SERVICES },
  { kind: "menu", id: "business", label: "Business Services", items: BUSINESS_SERVICES },
  { kind: "link", href: "/industries", label: "Industries" },
  { kind: "link", href: "/our-process", label: "Our Process" },
  { kind: "link", href: "/contact", label: "Contact" },
];

const linkClass =
  "whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:bg-brand-50 hover:text-brand-700";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // Which service group is expanded inside the mobile menu.
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close everything on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setMobileGroup(null);
  }, [pathname]);

  // While the mobile menu is open: lock page scroll, close on Escape, and
  // close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    const mq = window.matchMedia("(min-width: 1280px)");
    function onChange() {
      if (mq.matches) setMobileOpen(false);
    }
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close an open dropdown on outside click or Escape.
  useEffect(() => {
    if (!openMenu) return;
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />

        <nav ref={navRef} className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) =>
            item.kind === "link" ? (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ) : (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === item.id}
                  aria-haspopup="true"
                  // Open only: on desktop the hover has usually opened it already,
                  // so a toggle here would immediately close it again.
                  onClick={() => setOpenMenu(item.id)}
                  className={`${linkClass} inline-flex items-center gap-1`}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition ${openMenu === item.id ? "rotate-180" : ""}`}
                  />
                </button>
                {openMenu === item.id && (
                  <div className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
                      {item.items.map(({ href, title, short, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-brand-50"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink-900">{title}</span>
                            <span className="mt-0.5 block text-xs leading-5 text-ink-500">{short}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </nav>

        <div className="hidden xl:block">
          <Link href="/contact" className="btn-primary">
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="-mr-2 grid h-11 w-11 place-items-center rounded-lg text-ink-700 transition active:bg-brand-50 xl:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200/70 bg-white xl:hidden"
        >
          <div className="container-x flex flex-col gap-1 pb-8 pt-3">
            {NAV.map((item) =>
              item.kind === "link" ? (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-xl px-3 py-3 text-base font-medium transition active:bg-brand-50 ${
                    isActive(item.href)
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-800"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={mobileGroup === item.id}
                    onClick={() =>
                      setMobileGroup((g) => (g === item.id ? null : item.id))
                    }
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium transition active:bg-brand-50 ${
                      item.items.some((s) => isActive(s.href))
                        ? "text-brand-700"
                        : "text-ink-800"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink-400 transition ${
                        mobileGroup === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileGroup === item.id && (
                    <div className="mb-2 ml-3 border-l border-brand-100 pl-2">
                      {item.items.map(({ href, title, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          aria-current={isActive(href) ? "page" : undefined}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium transition active:bg-brand-50 ${
                            isActive(href)
                              ? "bg-brand-50 text-brand-700"
                              : "text-ink-700"
                          }`}
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                            <Icon className="h-4 w-4" />
                          </span>
                          {title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}
            <Link href="/contact" className="btn-primary mt-4 w-full">
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
