import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "../ui/Button";
import { COMPANY } from "../../lib/constants";
import { fadeUp } from "../../lib/animations";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${COMPANY.whatsapp}`;

  return (
    <section id="contact" className="section-pad py-20 lg:py-28 bg-brand-cream/50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal">
            Visit us at Maradu Market
          </h2>
          <p className="mt-4 text-brand-muted text-lg leading-relaxed">
            Find {COMPANY.legalName} near A.U.W.M Market, Maradu — or send an enquiry below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="rounded-[1.75rem] bg-white p-7 space-y-5 shadow-sm">
              <ContactRow
                icon={MapPin}
                label="Business Address"
                value={
                  <>
                    {COMPANY.address}
                    <span className="mt-1 block text-brand-muted font-normal">
                      {COMPANY.addressLine2}
                    </span>
                  </>
                }
              />
              <ContactRow icon={Clock} label="Business Hours" value={COMPANY.hours} />
              <ContactRow
                icon={Mail}
                label="Email"
                value={COMPANY.email}
                href={`mailto:${COMPANY.email}`}
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 font-semibold text-white hover:brightness-95 transition-all"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>

            <div className="overflow-hidden rounded-[1.75rem] border border-black/5 h-56 bg-white">
              <iframe
                title="AUWM Maradu location map"
                src={COMPANY.mapEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-[1.75rem] bg-white p-6 sm:p-8 shadow-sm"
          >
            {submitted ? (
              <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
                <p className="font-display text-2xl font-semibold text-brand-green">Thank you!</p>
                <p className="mt-2 text-brand-muted max-w-md">
                  Your enquiry has been received. Our team will get back to you shortly.
                </p>
                <Button className="mt-6" onClick={() => setSubmitted(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Company Name" name="company" />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone Number" name="phone" type="tel" required />
                <Field label="Country" name="country" />
                <Field label="Subject" name="subject" required />
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-brand-charcoal mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full rounded-xl border border-black/10 bg-brand-cream/40 px-4 py-3 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition"
                  />
                </div>
                <div className="sm:col-span-2 pt-2">
                  <Button type="submit" size="lg">
                    Send Enquiry
                  </Button>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: ReactNode;
  href?: string;
}) {
  const content = href ? (
    <a href={href} className="text-brand-charcoal hover:text-brand-green transition-colors">
      {value}
    </a>
  ) : (
    <span className="text-brand-charcoal">{value}</span>
  );

  return (
    <div className="flex gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">{label}</p>
        <div className="mt-0.5 text-sm font-medium leading-snug">{content}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-brand-charcoal mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-black/10 bg-brand-cream/40 px-4 py-3 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition"
      />
    </div>
  );
}
