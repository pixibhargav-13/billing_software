import Image, { StaticImageData } from "next/image";
import { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  /** Photo shown on the right. Ignored when `aside` is given. */
  image?: string | StaticImageData;
  /** Custom right-hand panel (used by pages that have no photo). */
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-50/60 to-white">
      <div className="hero-aura absolute inset-0" />
      <div className="dot-bg absolute inset-0 opacity-50" />
      <div className="container-x relative grid items-center gap-8 py-10 sm:gap-10 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h-display mt-4 sm:mt-5">{title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 sm:mt-5 sm:text-lg text-ink-500">
            {subtitle}
          </p>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-brand-100/60 blur-2xl" />
          {aside ? (
            aside
          ) : image ? (
            <div className="media-frame">
              <Image
                src={image}
                alt=""
                width={900}
                height={700}
                className="img-fade h-56 w-full object-cover sm:h-[420px]"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
