import Link from "next/link";
import {
  ArrowRight,
  Target,
  Users,
  Lightbulb,
  Globe2,
  ShieldCheck,
} from "lucide-react";

const capabilities = [
  {
    icon: Users,
    title: "Specialized Talent",
    description:
      "We connect organizations with technology professionals across ERP, QA, project management, business analysis, and enterprise technology.",
  },
  {
    icon: Lightbulb,
    title: "Technology Expertise",
    description:
      "Our focus spans technology consulting, quality engineering, enterprise systems, and digital transformation initiatives.",
  },
  {
    icon: Globe2,
    title: "Flexible Delivery",
    description:
      "We support engagement models that can incorporate local, remote, and global technology resources based on client requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Alignment",
    description:
      "We focus on understanding the requirement first, then aligning people and capabilities with the client's business and technical needs.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              About Cognimotion Labs
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Connecting people, technology, and business outcomes.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Cognimotion Labs is a technology consulting and talent
              solutions company focused on helping organizations access
              the expertise they need to deliver technology initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
              Built around people and technology.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Technology initiatives require more than software and
              infrastructure. They require experienced people who understand
              the business, the technology, and the objectives behind the
              project.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Cognimotion Labs works with organizations to identify
              technology needs, provide specialized professionals, and
              support delivery across a range of enterprise technology
              initiatives.
            </p>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="rounded-3xl bg-slate-50 p-8 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">

                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <Target className="text-blue-600" size={28} />

                  <h3 className="mt-5 font-semibold text-slate-900">
                    Business Focus
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Understanding the business objective behind every
                    technology requirement.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <Users className="text-emerald-500" size={28} />

                  <h3 className="mt-5 font-semibold text-slate-900">
                    People Focus
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Connecting organizations with professionals aligned
                    to their needs.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <Lightbulb className="text-blue-600" size={28} />

                  <h3 className="mt-5 font-semibold text-slate-900">
                    Technology
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Supporting enterprise technology and transformation
                    initiatives.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <Globe2 className="text-emerald-500" size={28} />

                  <h3 className="mt-5 font-semibold text-slate-900">
                    Flexible Delivery
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Flexible workforce and delivery models based on
                    engagement requirements.
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              What We Bring
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
              Expertise designed around your requirements.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Our approach combines technology expertise, specialized
              talent, and flexible engagement models to support organizations
              at different stages of their technology journey.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <div
                  key={capability.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {capability.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {capability.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Approach */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl bg-slate-900 px-8 py-14 sm:px-12 lg:px-16">

            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">

              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                  Our Approach
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
                  Understand first. Align carefully. Deliver with purpose.
                </h2>

                <p className="mt-5 text-lg leading-8 text-slate-300">
                  We believe successful technology engagements start with
                  understanding the client's requirements, priorities,
                  environment, and desired outcomes.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                Talk to Us
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
