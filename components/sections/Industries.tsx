import {
  Landmark,
  HeartPulse,
  ShieldCheck,
  ShoppingCart,
  Factory,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const industries = [
  {
    icon: Landmark,
    title: "Banking & Financial Services",
    description:
      "Technology and specialized talent supporting financial systems, digital transformation, QA, and enterprise applications.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Technology professionals supporting healthcare applications, testing, data, integrations, and digital initiatives.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description:
      "Technology expertise for insurance platforms, enterprise applications, quality engineering, and modernization programs.",
  },
  {
    icon: ShoppingCart,
    title: "Retail & Consumer",
    description:
      "Technology and delivery support for customer experiences, enterprise systems, digital commerce, and data initiatives.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Technology professionals supporting enterprise systems, process modernization, quality engineering, and operational transformation.",
  },
  {
    icon: Building2,
    title: "Government & Public Sector",
    description:
      "Technology and project delivery expertise supporting modernization, enterprise applications, testing, and digital services.",
  },
];

export default function Industries() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Industries We Serve
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Technology expertise across industries.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            We bring technology expertise and specialized talent to
            organizations operating in complex and highly demanding
            environments.
          </p>
        </div>

        {/* Industry grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
              >
                {/* Decorative element */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-50 transition duration-300 group-hover:scale-150" />

                {/* Icon */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={23} />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {industry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {industry.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-600">
                    Explore expertise
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
