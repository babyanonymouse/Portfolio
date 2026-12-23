import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import MagneticButton from "@/components/MagneticButton";
import { tapTransition } from "@/components/motion";

const emailConfig = {
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
};

const isEmailConfigured = Object.values(emailConfig).every(Boolean);

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const shouldReduceMotion = useReducedMotion();

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("");

    if (!isEmailConfigured) {
      setStatus("The contact form is not configured yet. Please try again later.");
      return;
    }

    setSending(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    try {
      await emailjs.send(emailConfig.serviceId, emailConfig.templateId, values, {
        publicKey: emailConfig.publicKey,
      });
      form.reset();
      setStatus("Your message was sent.");
    } catch (error) {
      console.error("EmailJS request failed.", error);
      setStatus("Your message could not be sent. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-20">
        <div>
          <h2 className="mb-4 font-display text-4xl font-medium md:text-5xl">
            Let’s talk about your project.
          </h2>
          <p className="max-w-md leading-7 text-muted">
            Use the form to ask about web development or IT support.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-accent underline underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm" htmlFor="contact-name">
            Name
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              className="min-h-12 rounded-lg border border-line bg-bg px-4 text-base"
            />
          </label>
          <label className="grid gap-2 text-sm" htmlFor="contact-email">
            Email
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="min-h-12 rounded-lg border border-line bg-bg px-4 text-base"
            />
          </label>
          <label className="grid gap-2 text-sm" htmlFor="contact-subject">
            Subject
            <input
              id="contact-subject"
              name="subject"
              required
              className="min-h-12 rounded-lg border border-line bg-bg px-4 text-base"
            />
          </label>
          <label className="grid gap-2 text-sm" htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              required
              className="resize-y rounded-lg border border-line bg-bg px-4 py-3 text-base"
            />
          </label>
          <MagneticButton>
            <motion.button
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={tapTransition}
              className="min-h-12 w-fit rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={sending || !isEmailConfigured}
              data-magnetic={
                sending || !isEmailConfigured ? undefined : ""
              }
            >
              {sending ? "Sending…" : "Send message"}
            </motion.button>
          </MagneticButton>
          {!isEmailConfigured && (
            <p className="text-sm text-muted">
              Email delivery is unavailable until EmailJS is configured.
            </p>
          )}
          <p className="min-h-6 text-sm text-muted" role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
