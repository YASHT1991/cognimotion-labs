import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Users,
  Globe2,
  CheckCircle2,
  Send,
} from "lucide-react";

const areas = [
  {
    icon: Code2,
    title: "Technology & Engineering",
    description:
      "Software engineers, developers, architects, cloud professionals, and other technology specialists.",
  },
  {
    icon: BriefcaseBusiness,
    title: "ERP & Enterprise Technology",
    description:
      "Professionals with experience across ERP platforms, enterprise applications, integrations, and transformation programs.",
  },
  {
    icon: CheckCircle2,
    title: "QA & Quality Engineering",
    description:
      "QA analysts, automation engineers, test leads, performance specialists, and quality engineering professionals.",
  },
  {
    icon: Users,
    title: "Project & Business Professionals",
    description:
      "Project managers, program managers, business analysts, product professionals, and delivery specialists.",
  },
];

const benefits = [
  "Opportunities across technology and enterprise environments",
  "Contract, contract-to-hire, and permanent opportunities",
  "Local, remote, and flexible engagement possibilities",
  "Exposure to diverse technology projects and organizations",
  "Professional opportunities aligned with your experience",
  "A straightforward approach to connecting talent with requirements",
];

export default function CareersPage() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Careers at Cognimotion Labs
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Build your next opportunity with us.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              We connect technology professionals with organizations
              looking for specialized expertise. If you're exploring your
              next opportunity, we'd like to hear from you.
            </p>

            <Link
              href="#talent-form"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Submit Your Profile
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* Who we're looking for */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Opportunities
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Technology professionals are at the heart of what we do.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              We are interested in connecting with experienced professionals
              across a range of technology and business disciplines.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Why work with us */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Why Connect With Us
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
              Opportunities aligned with your expertise.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              We focus on understanding a professional's experience,
              technical strengths, career goals, and preferred engagement
              model so we can identify opportunities that are a meaningful
              fit.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">

            <ul className="space-y-5">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-emerald-500"
                  />

                  <span className="text-sm leading-6 text-slate-700">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

          </div>

        </div>
      </section>

      {/* Engagement models */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Engagement Models
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
              Flexible opportunities.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Depending on the requirement and opportunity, professionals
              may be considered for different types of engagements.
            </p>

          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 p-7">
              <h3 className="text-xl font-semibold text-slate-900">
                Contract
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Project and consulting opportunities with defined
                engagement periods.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <h3 className="text-xl font-semibold text-slate-900">
                Contract-to-Hire
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Opportunities that may transition into longer-term
                employment with the client.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <h3 className="text-xl font-semibold text-slate-900">
                Permanent
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Permanent placement opportunities based on client
                requirements and candidate fit.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Talent form */}
      <section
        id="talent-form"
        className="bg-slate-900 py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-start">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Join Our Talent Network
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Tell us about yourself.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-300">
              Submit your information and let us know about your experience,
              technical expertise, and the type of opportunities you're
              looking for.
            </p>

            <div className="mt-8 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-blue-400">
                <Globe2 size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Flexible opportunities
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Let us know whether you're interested in contract,
                  contract-to-hire, permanent, or project-based work.
                </p>
              </div>
            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl sm:p-10">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Send size={19} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Submit Your Profile
                </h3>

                <p className="text-sm text-slate-500">
                  Tell us about your experience.
                </p>
              </div>
            </div>

            <form className="mt-8 space-y-5">

              <div>
                <label
                  htmlFor="candidate-name"
                  className="text-sm font-medium text-slate-700"
                >
                  Full Name *
                </label>

                <input
                  id="candidate-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="candidate-email"
                  className="text-sm font-medium text-slate-700"
                >
                  Email *
                </label>

                <input
                  id="candidate-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="candidate-phone"
                  className="text-sm font-medium text-slate-700"
                >
                  Phone
                </label>

                <input
                  id="candidate-phone"
                  name="phone"
                  type="tel"
                  placeholder="+1"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="expertise"
                  className="text-sm font-medium text-slate-700"
                >
                  Primary Expertise *
                </label>

                <input
                  id="expertise"
                  name="expertise"
                  type="text"
                  required
                  placeholder="e.g. ERP, QA Automation, Project Management"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="engagement"
                  className="text-sm font-medium text-slate-700"
                >
                  Preferred Engagement *
                </label>

                <select
                  id="engagement"
                  name="engagement"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="contract">
                    Contract
                  </option>
                  <option value="contract-to-hire">
                    Contract-to-Hire
                  </option>
                  <option value="permanent">
                    Permanent
                  </option>
                  <option value="project">
                    Project-Based
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="candidate-message"
                  className="text-sm font-medium text-slate-700"
                >
                  Additional Information
                </label>

                <textarea
                  id="candidate-message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your experience, location, availability, or the type of opportunity you're looking for..."
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                Submit Profile
                <ArrowRight size={18} />
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                By submitting this form, you agree that Cognimotion Labs
                may use the information provided to contact you regarding
                relevant opportunities.
              </p>

            </form>

          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Don't see the right opportunity?
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Submit your profile anyway. As our client network grows,
            new opportunities may become available.
          </p>

          <Link
            href="#talent-form"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-800"
          >
            Join Our Talent Network
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}
