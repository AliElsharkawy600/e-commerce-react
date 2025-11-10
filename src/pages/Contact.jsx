function Contact() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Have a question or want to collaborate? Reach out and we&apos;ll get back to you within one business day.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Email</h2>
            <a href="mailto:support@shopdemo.dev" className="mt-2 block text-sm text-primary">
              support@shopdemo.dev
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Phone</h2>
            <a href="tel:+1234567890" className="mt-2 block text-sm text-primary">
              +1 (234) 567-890
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Location</h2>
            <p className="mt-2 text-sm text-slate-600">123 Demo Street, Innovation City, USA</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Hours</h2>
            <p className="mt-2 text-sm text-slate-600">Mon - Fri: 9:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
