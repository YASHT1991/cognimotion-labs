import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      {/* Background decoration */}
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-100 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-100 blur-3xl" />

      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
        
        {/* Left side */}
        <div>
          {/* Small badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Technology & Talent Solutions
          </div>

          {/* Main heading */}
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">
            Building{" "}
            <span className="text-blue-600">
              Smarter Technology
            </span>{" "}
            Teams.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Cognimotion Labs helps organizations accelerate digital
            transformation through technology consulting, ERP expertise,
            quality engineering, and specialized IT talent.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Talk to an Expert
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Explore Our Services
            </Link>
          </div>

          {/* Trust points */}
          <div className="mt-10 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="text-emerald-500"
              />
              Experienced Professionals
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="text-emerald-500"
              />
              Flexible Engagement
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="hidden lg:block">
          <div className="relative mx-auto max-w-lg">
            
            {/* Main visual card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
              
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Cognimotion Labs
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Technology Expertise
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <div className="h-5 w-5 rounded-full bg-blue-600" />
                </div>
              </div>

              {/* Skill cards */}
              <div className="space-y-4">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">
                    ERP & Enterprise Systems
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Specialized technology professionals
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">
                    Quality Engineering
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    QA, automation & testing expertise
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">
                    Technology Consulting
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Strategy, transformation & delivery
                  </p>
                </div>
              </div>

            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-8 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl">
              <p className="text-xs font-medium text-slate-500">
                Focus
              </p>

              <p className="mt-1 font-bold text-slate-900">
                People + Technology
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
