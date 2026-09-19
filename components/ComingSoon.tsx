import Image from "next/image";
import logoImage from "../app/assets/logo.png";

export default function ComingSoon() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="hero-aura absolute inset-0" />
      <div className="dot-bg absolute inset-0 opacity-50" />

      <div className="container-x relative flex flex-1 flex-col items-center justify-center py-16 text-center">
        <Image
          src={logoImage}
          alt="Acuentra logo"
          width={80}
          height={80}
          className="h-16 w-auto rounded-xl object-contain"
          priority
        />

        <span className="eyebrow mt-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
          </span>
          Launching soon
        </span>

        <h1 className="h-display mt-6 max-w-3xl">
          Something great is{" "}
          <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
            coming soon
          </span>
        </h1>
      </div>

      <footer className="relative border-t border-slate-200/70 bg-white/60 backdrop-blur">
        <div className="container-x py-5 text-center text-xs text-ink-400">
          <p>© {new Date().getFullYear()} Acuentra. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
