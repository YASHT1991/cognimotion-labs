import {
  MessageSquareText,
  Search,
  UserCheck,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Understand Your Needs",
    description:
      "We start by understanding your business objectives, technology requirements, project scope, and workforce needs.",
  },
  {
    number: "02",
    icon: Search,
    title: "Identify the Right Expertise",
    description:
      "Our team identifies professionals and technology capabilities that align with your requirements and engagement model.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "Screen & Validate",
    description:
      "Candidates are reviewed for relevant experience, technical capabilities, communication, and overall fit.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver & Support",
    description:
      "Once selected, we support onboarding and remain engaged throughout the delivery lifecycle.",
  },
];

export default function Process() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Our Process
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            From requirement to delivery.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            A straightforward approach designed to help organizations
            find the right technology expertise and move projects forward.
          </p>
        </div>

        {/* Process steps */}
        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {/* Connecting line */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-slate-700 lg:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative text-center"
              >
                {/* Icon */}
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-blue-400">
                  <Icon size={28} />
                </div>

                {/* Number */}
                <p className="mt-5 text-xs font-bold tracking-widest text-blue-400">
                  STEP {step.number}
                </p>

                {/* Title */}
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
