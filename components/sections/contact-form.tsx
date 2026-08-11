export function ContactForm() {
  return (
    <form className="grid gap-4 rounded-xl border border-steel-300 bg-surface p-5">
      <h3 className="text-lg font-semibold text-steel-900">Request a Quote</h3>
      <p className="text-sm text-steel-700">
        Share your requirement and our team will contact you with technical guidance and a quotation.
      </p>

      <label className="grid gap-1 text-sm text-steel-700">
        Full Name
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className="rounded-md border border-steel-300 bg-white px-3 py-2 text-sm outline-none ring-accent-400 focus:ring-2"
        />
      </label>

      <label className="grid gap-1 text-sm text-steel-700">
        Company
        <input
          type="text"
          name="company"
          placeholder="Company name"
          className="rounded-md border border-steel-300 bg-white px-3 py-2 text-sm outline-none ring-accent-400 focus:ring-2"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm text-steel-700">
          Phone
          <input
            type="tel"
            name="phone"
            placeholder="+966..."
            className="rounded-md border border-steel-300 bg-white px-3 py-2 text-sm outline-none ring-accent-400 focus:ring-2"
          />
        </label>
        <label className="grid gap-1 text-sm text-steel-700">
          Email
          <input
            type="email"
            name="email"
            placeholder="name@company.com"
            className="rounded-md border border-steel-300 bg-white px-3 py-2 text-sm outline-none ring-accent-400 focus:ring-2"
          />
        </label>
      </div>

      <label className="grid gap-1 text-sm text-steel-700">
        Required Service
        <input
          type="text"
          name="service"
          placeholder="Laser cutting, fabrication, installation..."
          className="rounded-md border border-steel-300 bg-white px-3 py-2 text-sm outline-none ring-accent-400 focus:ring-2"
        />
      </label>

      <label className="grid gap-1 text-sm text-steel-700">
        Project Details
        <textarea
          name="message"
          rows={5}
          placeholder="Share material specs, quantities, timelines, and site details."
          className="rounded-md border border-steel-300 bg-white px-3 py-2 text-sm outline-none ring-accent-400 focus:ring-2"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-fit items-center rounded-md bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-400"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
