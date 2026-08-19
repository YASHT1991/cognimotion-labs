"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      interest: formData.get("interest"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your inquiry."
        );
      }

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-6"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="text-sm font-medium text-slate-700"
        >
          Full Name *
        </label>

        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Company */}
      <div>
        <label
          htmlFor="company"
          className="text-sm font-medium text-slate-700"
        >
          Company *
        </label>

        <input
          id="company"
          name="company"
          type="text"
          required
          placeholder="Company name"
          className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Email + Phone */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium text-slate-700"
          >
            Business Email *
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="text-sm font-medium text-slate-700"
          >
            Phone
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+1"
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Interest */}
      <div>
        <label
          htmlFor="interest"
          className="text-sm font-medium text-slate-700"
        >
          What can we help with? *
        </label>

        <select
          id="interest"
          name="interest"
          required
          defaultValue=""
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="" disabled>
            Select an option
          </option>

          <option value="IT Staffing">
            IT Staffing
          </option>

          <option value="ERP & Enterprise Solutions">
            ERP & Enterprise Solutions
          </option>

          <option value="Quality Engineering">
            Quality Engineering
          </option>

          <option value="Project & Program Management">
            Project & Program Management
          </option>

          <option value="Business Analysis">
            Business Analysis
          </option>

          <option value="Technology Consulting">
            Technology Consulting
          </option>

          <option value="Other">
            Other
          </option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="text-sm font-medium text-slate-700"
        >
          Tell us about your requirements *
        </label>

        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Tell us about your project, technology requirements, timeline, or workforce needs..."
          className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Success */}
      {success && (
        <div className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">
          Thank you. Your inquiry has been submitted successfully.
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Submit Inquiry"}

        {!loading && <ArrowRight size={18} />}
      </button>

      <p className="text-center text-xs leading-5 text-slate-500">
        By submitting this form, you agree that Cognimotion Labs
        may use the information provided to respond to your inquiry.
      </p>
    </form>
  );
}
