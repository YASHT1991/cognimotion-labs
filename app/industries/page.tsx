import Link from "next/link";
import {
  ArrowRight,
  Landmark,
  HeartPulse,
  ShieldCheck,
  ShoppingCart,
  Factory,
  Building2,
  CheckCircle2,
} from "lucide-react";

const industries = [
  {
    icon: Landmark,
    title: "Banking & Financial Services",
    description:
      "Technology and specialized talent supporting financial platforms, enterprise systems, quality engineering, and digital transformation initiatives.",
    capabilities: [
      "Enterprise application support",
      "QA & test automation",
      "Business analysis",
      "Project & program management",
    ],
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Technology professionals supporting healthcare applications, integrations, testing, data initiatives, and digital transformation.",
    capabilities: [
      "Application testing",
      "Systems integration",
      "Business analysis",
      "Technology project delivery",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description:
      "Technology expertise supporting insurance platforms, enterprise applications, modernization programs, and quality engineering.",
    capabilities: [
      "Enterprise systems",
      "QA & automation",
      "Application modernization",
      "Project management",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Retail & Consumer",
    description:
      "Technology and delivery professionals supporting digital commerce, customer platforms, enterprise systems, and data initiatives.",
    capabilities: [
      "Digital applications",
      "ERP & enterprise systems",
      "Quality engineering",
      "Technology delivery",
    ],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Technology professionals supporting enterprise applications, operational systems, process modernization, and technology transformation.",
    capabilities: [
      "ERP support",
      "Application testing",
      "Business process analysis",
      "Technology transformation",
    ],
  },
  {
    icon: Building2,
    title: "Government & Public Sector",
    description:
      "Technology and project delivery expertise supporting modernization, enterprise applications, testing, and digital services.",
    capabilities: [
      "Enterprise applications",
      "QA & testing",
      "Project management",
      "Digital transformation",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Industries
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Technology expertise across complex industries.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Cognimotion Labs supports organizations across industries
              where technology, specialized talent, and reliable delivery
              are critical to business outcomes.
            </p>

          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Our Industry Focus
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Expertise aligned to your business environment.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Every industry has different technology requirements,
              regulatory environments, business processes, and delivery
              challenges. Our approach starts by understanding those
              differences.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <div
                  key={industry.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >

                  <div className="flex items-start justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      {String(industries.indexOf(industry) + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                  </div>

                  <h3 className="mt-7 text-2xl font-semibold text-slate-900">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {industry.description}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {industry.capabilities.map((capability) => (
                      <div
                        key={capability}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-emerald-500"
                        />
                        {capability}
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
                  >
                    Discuss your requirements
                    <ArrowRight size={16} />
                  </Link>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Cross-industry capabilities */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Cross-Industry Capabilities
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
                Technology capabilities that travel across industries.
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                While industry knowledge matters, many technology
                capabilities apply across business environments. Cognimotion
                Labs can support organizations with specialized expertise
                across the technology lifecycle.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              {[
                "ERP & Enterprise Systems",
                "Quality Engineering",
                "Test Automation",
                "Project & Program Management",
                "Business Analysis",
                "Digital Transformation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-500"
                    />
                  </div>

                  <span className="text-sm font-semibold text-slate-800">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-3xl bg-blue-600 px-8 py-14 text-center sm:px-12">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
              Let's Talk
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Need technology expertise in your industry?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
              Tell us about your business requirements, project,
              or workforce needs and let's explore how Cognimotion Labs
              can help.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Talk to an Expert
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}
