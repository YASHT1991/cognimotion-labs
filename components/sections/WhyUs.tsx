import {
  Clock3,
  Globe2,
  ShieldCheck,
  Users,
  ArrowRight,
} from "lucide-react";

const advantages = [
  {
    icon: Users,
    title: "Specialized Talent",
    description:
      "Access experienced professionals across ERP, QA, project management, business analysis, and enterprise technology.",
  },
  {
    icon: Clock3,
    title: "Faster Delivery",
    description:
      "A streamlined approach to identifying, screening, and presenting technology professionals for your requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "We emphasize technical capability, communication, experience, and alignment with each engagement.",
  },
  {
    icon: Globe2,
    title: "Flexible Delivery",
    description:
      "Support for local, remote, and global delivery models based on your project and workforce requirements.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Why Cognimotion Labs
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              The right people for the right technology challenges.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Technology projects succeed when the right expertise is available
            at the right time. We help organizations build capable teams and
            access specialized technology expertise without unnecessary
            complexity.
          </p>
        </div>

        {/* Advantage cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage) => {
            const Icon = advantage.icon;

            return (
              <div
                key={advantage.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-slate-900">
                  {advantage.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {advantage.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col gap-5 rounded-2xl bg-slate-900 px-8 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xl font-semibold text-white">
              Looking for specialized technology talent?
            </p>

            <p className="mt-1 text-sm text-slate-300">
              Tell us what you're building and we'll explore how we can help.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Talk to Us
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
