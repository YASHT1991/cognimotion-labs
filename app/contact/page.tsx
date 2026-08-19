import {
  Mail,
  MapPin,
  Phone,
  Clock3,
  ArrowRight,
} from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Contact Cognimotion Labs
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s start a conversation.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Whether you need technology talent, ERP expertise,
              quality engineering, or consulting support, we&apos;d
              be happy to understand your requirements.
            </p>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            {/* Contact Information */}
            <div>

              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Get in touch
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                Tell us what you&apos;re looking to accomplish.
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-600">
                Share a little about your organization, project,
                staffing requirements, or technology challenge.
                Our team will review your inquiry and get back to you.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-7">

                {/* Email */}
                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Mail size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Email
                    </p>

                    <a
                      href="mailto:info@cognimotionlabs.com"
                      className="mt-1 block text-sm text-slate-600 transition hover:text-blue-600"
                    >
                      info@cognimotionlabs.com
                    </a>
                  </div>

                </div>

                {/* Phone */}
                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Phone
                    </p>

                    <a
                      href="tel:+16474076083"
                      className="mt-1 block text-sm text-slate-600 transition hover:text-blue-600"
                    >
                      +1 (647) 407-6083
                    </a>
                  </div>

                </div>

                {/* Location */}
                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Location
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      Ontario, Canada
                    </p>
                  </div>

                </div>

                {/* Hours */}
                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Business Hours
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      Monday – Friday
                    </p>

                    <p className="text-sm text-slate-600">
                      9:00 AM – 5:00 PM
                    </p>
                  </div>

                </div>

              </div>

              {/* Business note */}
              <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">

                <p className="text-sm font-semibold text-slate-900">
                  Looking for technology talent?
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Tell us about your hiring requirements,
                  technology stack, timeline, and project needs.
                  We can help identify the right talent and delivery
                  approach.
                </p>

              </div>

            </div>

            {/* Contact Form */}
            <div
              id="contact-form"
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10"
            >

              <div>

                <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                  Business Inquiry
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Tell us about your requirements
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Complete the form and our team will get back to you.
                </p>

              </div>

              <ContactForm />

            </div>

          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Start a conversation
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Have a project in mind?
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Let&apos;s explore how Cognimotion Labs can support
            your organization.
          </p>

          <a
            href="#contact-form"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Start an Inquiry
            <ArrowRight size={18} />
          </a>

        </div>

      </section>

    </main>
  );
}
