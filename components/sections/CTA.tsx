import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-8 py-16 sm:px-12 lg:px-16">
          
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            
            {/* Content */}
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
                Let's Work Together
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Have a technology challenge?
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">
                Whether you need specialized technology talent, ERP
                expertise, quality engineering, or consulting support,
                let's talk about what you're building.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                Start a Conversation
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-300 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                <MessageCircle size={18} />
                Explore Services
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
