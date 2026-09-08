import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        
        {/* Left side */}
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Technology & Talent Solutions
          </div>

          {/* Heading */}
          <h1 className="mt-7 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Technology expertise.
            <br />
            <span className="text-blue-400">The right people.</span>
            <br />
            Better delivery.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Cognimotion Labs helps organizations solve technology challenges
            through specialized talent, enterprise expertise, quality
            engineering, and technology consulting.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Talk to an Expert
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Trust points */}
          <div className="mt-8 flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:gap-7">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-400" />
              Experienced Professionals
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-400" />
              Flexible Engagement
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-400" />
              Enterprise Focus
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="relative hidden lg:block">
          <div className="rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-2xl backdrop-blur">
            
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">
                  Cognimotion Labs
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  Technology Expertise
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
                <span className="h-3 w-3 rounded-full bg-blue-400" />
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <p className="font-semibold text-white">
                  ERP & Enterprise Systems
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Specialized technology professionals
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <p className="font-semibold text-white">
                  Quality Engineering
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  QA, automation & testing expertise
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <p className="font-semibold text-white">
                  Technology Consulting
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Strategy, transformation & delivery
                </p>
              </div>
            </div>

            <div className="mt-6 inline-flex rounded-xl border border-slate-700 bg-slate-800 px-4 py-3">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  People + Technology
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}