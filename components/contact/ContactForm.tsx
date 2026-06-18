"use client";
import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Errors = { name?: string; email?: string; message?: string };

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = "Please enter a valid email.";
    if (!message) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-gold/30 bg-ivory p-10 text-center">
        <h3 className="text-2xl font-extrabold text-navy">Thank you</h3>
        <p className="mt-2 text-muted">Your inquiry has been received. A Woolberry Tex merchandiser will reply within one business day.</p>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-navy outline-none focus:border-gold";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-navy">Name</label>
        <input id="name" name="name" className={field} />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-sm font-semibold text-navy">Company</label>
          <input id="company" name="company" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-navy">Email</label>
          <input id="email" name="email" type="email" className={field} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="country" className="text-sm font-semibold text-navy">Country</label>
          <input id="country" name="country" className={field} />
        </div>
        <div>
          <label htmlFor="interest" className="text-sm font-semibold text-navy">Interest</label>
          <select id="interest" name="interest" className={field}>
            <option>Knitwear</option><option>Woven</option><option>Denim</option><option>Sweater</option><option>Workwear</option><option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-navy">Message</label>
        <textarea id="message" name="message" rows={5} className={field} />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>
      <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5">Send inquiry <ArrowRight size={16} weight="bold" aria-hidden /></button>
    </form>
  );
}
