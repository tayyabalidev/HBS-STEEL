"use client";

export function ContactForm() {
  return (
    <form className="grid gap-5 rounded-2xl border border-white/15 bg-white/5 p-6 text-white shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md">
      <h3 className="text-lg font-semibold text-white">Request a Quote</h3>
      <p className="text-sm text-white/75">
        Share your drawings or requirements and our team will respond with guidance and a detailed
        quotation.
      </p>

      <label className="grid gap-1.5 text-sm text-white/80">
        Full Name
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className="rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none ring-accent-500 transition-colors focus:border-accent-500 focus:ring-2"
        />
      </label>

      <label className="grid gap-1.5 text-sm text-white/80">
        Company
        <input
          type="text"
          name="company"
          placeholder="Company or project name"
          className="rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none ring-accent-500 transition-colors focus:border-accent-500 focus:ring-2"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-white/80">
          Phone
          <input
            type="tel"
            name="phone"
            placeholder="+966..."
            className="rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none ring-accent-500 transition-colors focus:border-accent-500 focus:ring-2"
          />
        </label>
        <label className="grid gap-1.5 text-sm text-white/80">
          Email
          <input
            type="email"
            name="email"
            placeholder="name@company.com"
            className="rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none ring-accent-500 transition-colors focus:border-accent-500 focus:ring-2"
          />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm text-white/80">
        Required Service
        <input
          type="text"
          name="service"
          placeholder="Laser cutting, fabrication, powder coating, installation..."
          className="rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none ring-accent-500 transition-colors focus:border-accent-500 focus:ring-2"
        />
      </label>

      <label className="grid gap-1.5 text-sm text-white/80">
        Project Details
        <textarea
          name="message"
          rows={5}
          placeholder="Share material specs, quantities, drawings notes, timelines, and site details."
          className="rounded-md border border-white/20 bg-navy-900/70 px-3 py-2.5 text-sm text-white outline-none ring-accent-500 transition-colors focus:border-accent-500 focus:ring-2"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-fit items-center rounded-md bg-[linear-gradient(135deg,#ff6b35_0%,#ff8a5f_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
