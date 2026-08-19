import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* Main Footer Grid */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight"
            >
              <span className="text-blue-400">Cogni</span>
              <span className="text-white">motion</span>
              <span className="text-emerald-400"> Labs</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              Technology consulting and talent solutions helping
              organizations build capable teams and deliver meaningful
              technology outcomes.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-white"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/careers"
                  className="transition hover:text-white"
                >
                  Careers
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white">
              Services
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-white"
                >
                  IT Staffing
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="transition hover:text-white"
                >
                  ERP Solutions
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="transition hover:text-white"
                >
                  Quality Engineering
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="transition hover:text-white"
                >
                  Technology Consulting
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white">
              Contact
            </h3>

            <ul className="mt-5 space-y-4 text-sm">

              <li className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-400"
                />
                <a
                  href="mailto:info@cognimotionlabs.com"
                  className="transition hover:text-white"
                >
                  info@cognimotionlabs.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-400"
                />
                <a
                  href="tel:+16474076083"
                  className="transition hover:text-white"
                >
                  +1 (647) 407-6083
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-400"
                />
                <span>Ontario, Canada</span>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">

          <p className="text-slate-500">
            © {new Date().getFullYear()} Cognimotion Labs. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-slate-500 transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-slate-500 transition hover:text-white"
            >
              Terms of Service
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}