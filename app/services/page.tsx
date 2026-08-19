import Link from "next/link";
import {
  ArrowRight,
  Users,
  Database,
  ShieldCheck,
  ClipboardCheck,
  UserRoundCheck,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "IT Staffing",
    description:
      "Access experienced technology professionals across development, QA, project management, business analysis, and enterprise technology.",
    capabilities: [
      "Contract staffing",
      "Contract-to-hire",
      "Technology professionals",
      "Project-based resources",
    ],
  },
  {
    icon: Database,
    title: "ERP & Enterprise Solutions",
    description:
      "Specialized expertise supporting enterprise applications, ERP implementations, upgrades, integrations, testing, and transformation initiatives.",
    capabilities: [
      "ERP implementation support",
      "ERP testing",
      "Integration & upgrade support",
      "Enterprise application expertise",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Quality Engineering",
    description:
      "End-to-end quality engineering capabilities designed to improve software quality, reliability, and delivery confidence.",
    capabilities: [
      "Manual testing",
      "Test automation",
      "Performance testing",
      "Regression & integration testing",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Project & Program Management",
    description:
      "Experienced professionals supporting complex technology initiatives from planning through delivery and operational transition.",
    capabilities: [
      "Project management",
      "Program management",
      "PMO support",
      "Agile delivery",
    ],
  },
  {
    icon: UserRoundCheck,
    title: "Business Analysis",
    description:
      "Business analysts who help translate business objectives into clear requirements, processes, and technology solutions.",
    capabilities: [
      "Requirements analysis",
      "Process analysis",
      "Stakeholder management",
      "Functional documentation",
    ],
  },
  {
    icon: Lightbulb,
    title: "Technology Consulting",
    description:
      "Technology expertise helping organizations evaluate opportunities, solve complex challenges, and move transformation initiatives forward.",
    capabilities: [
      "Technology strategy",
      "Digital transformation",
      "Solution advisory",
      "Technology delivery support",
    ],
  },
];

const engagementModels = [
  {
    number: "01",
    title: "Contract Staffing",
    description:
      "Flexible technology resources aligned to project requirements and timelines.",
  },
  {
    number: "02",
    title: "Contract-to-Hire",
    description:
      "Evaluate a professional through a contract engagement before making a longer-term hiring decision.",
  },
  {
    number: "03",
    title: "Permanent Placement",
    description:
      "Support for organizations looking to identify and hire technology professionals for permanent positions.",
  },
  {
    number: "04",
    title: "Project-Based Teams",
    description:
      "Build focused teams around defined technology initiatives and delivery objectives.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Our Services
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Technology talent and expertise built around your needs.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              From specialized technology professionals to consulting
              expertise, Cognimotion Labs helps organizations build teams,
              solve technology challenges, and deliver transformation
              initiatives.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                Request Talent
                <ArrowRight size={18} />
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-800"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              What We Offer
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Expertise across the technology lifecycle.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Our capabilities can be delivered independently or combined
              to support broader technology initiatives.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-emerald-500"
                        />
                        {capability}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
                  >
                    Discuss your needs
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Engagement Models
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
                Flexible ways to work with us.
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Different organizations have different workforce and
                delivery requirements. Our engagement models are designed
                to provide flexibility as those needs change.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-800"
              >
                Discuss an Engagement
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {engagementModels.map((model) => (
                <div
                  key={model.number}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <span className="text-sm font-bold text-blue-600">
                    {model.number}
                  </span>

                  <h3 className="mt-4 text-xl font-semibold text-slate-900">
                    {model.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {model.description}
                  </p>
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
              Let's Work Together
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Looking for technology expertise?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
              Tell us about your requirements and let's explore how
              Cognimotion Labs can support your organization.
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
