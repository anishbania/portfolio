"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { profile } from "@/app/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Please enter a valid email.";
    if (message.length < 20) nextErrors.message = "Please add a little more detail (20+ characters).";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { setReady(false); return; }
    setReady(true);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`;
  }

  return <form className="contact-form" onSubmit={submit} noValidate>
    <div className="field-row">
      <label>Name<input name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder="Your name" />{errors.name && <span id="name-error">{errors.name}</span>}</label>
      <label>Email<input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} placeholder="you@company.com" />{errors.email && <span id="email-error">{errors.email}</span>}</label>
    </div>
    <label>What are you building?<textarea name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} placeholder="A short note about the role, product, or backend challenge…" />{errors.message && <span id="message-error">{errors.message}</span>}</label>
    <div className="form-footer"><p>{ready && <><CheckCircle2 /> Your email app is opening.</>}</p><button type="submit">Start a conversation <ArrowUpRight /></button></div>
  </form>;
}
