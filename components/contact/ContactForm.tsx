"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contact } from "@/data/portfolio";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label text-cream/70">
        {label}
      </label>
      <div className="mt-3">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs tracking-wide text-gold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full border border-line bg-surface px-4 py-3.5 font-sans text-sm font-light tracking-wide text-cream outline-none transition-colors duration-400 placeholder:text-muted/60 focus:border-gold";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) next.email = "Please enter your email.";
    else if (!emailPattern.test(email.trim())) next.email = "Enter a valid email address.";
    if (!message.trim()) next.message = "Please include a short note.";
    else if (message.trim().length < 12) {
      next.message = "A little more context helps — at least a sentence.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Placeholder submit — replace with your email provider or API route.
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    setSubmitting(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div
        className="flex min-h-[320px] flex-col justify-center border border-line bg-surface px-8 py-12"
        role="status"
        aria-live="polite"
      >
        <Check size={22} strokeWidth={1.25} className="text-gold" />
        <h3 className="mt-6 font-serif text-3xl text-cream">
          {contact.successTitle}
        </h3>
        <p className="mt-4 max-w-md font-sans text-sm font-light leading-relaxed tracking-wide text-muted">
          {contact.successBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <Field id="name" label="Name" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${inputClass} resize-y`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>
      <Button type="submit" variant="solid" disabled={submitting}>
        {submitting ? "Sending" : "Send Message"}
      </Button>
    </form>
  );
}
