import {
  Users,
  Database,
  ShieldCheck,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "IT Staffing",
    description:
      "Connect with experienced technology professionals across development, QA, project management, business analysis, and enterprise systems.",
  },
  {
    icon: Database,
    title: "ERP & Enterprise Solutions",
    description:
      "Specialized professionals supporting ERP implementations, testing, upgrades, integrations, and enterprise transformation initiatives.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Engineering",
    description:
      "End-to-end QA and testing expertise including manual testing, automation, performance testing, and ERP quality assurance.",
  },
  {
    icon: Lightbulb,
    title: "Technology Consulting",
    description:
      "Strategic technology expertise helping organizations improve delivery, modernize systems, and accelerate digital transformation.",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            What We Do
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Technology expertise that moves your business forward.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            From specialized talent to technology consulting, Cognimotion
            Labs helps organizations solve complex technology challenges
            and deliver better outcomes.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-semibold text-slate-900">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>

                {/* Link */}
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-600">
                  Learn more
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
