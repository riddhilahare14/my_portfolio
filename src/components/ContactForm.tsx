"use client";
import { useState } from "react";
import { Send, AlertTriangle, CheckCircle2 } from "lucide-react";

type Fields = { name: string; email: string; subject: string; message: string };
const empty: Fields = { name: "", email: "", subject: "", message: "" };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  return e;
}

export function ContactForm({ email }: { email: string }) {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "unconfigured" | "error">("idle");

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (res.status === 501) return setState("unconfigured");
      if (!res.ok) return setState("error");
      setState("sent"); setF(empty);
    } catch { setState("error"); }
  }

  const field = (id: keyof Fields, label: string, type = "text") => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      {id === "message" ? (
        <textarea id={id} rows={6} value={f[id]} onChange={(e) => setF({ ...f, [id]: e.target.value })} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined}
          className="w-full rounded-2xl border border-line bg-white px-4 py-3 outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10" />
      ) : (
        <input id={id} type={type} value={f[id]} onChange={(e) => setF({ ...f, [id]: e.target.value })} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined}
          autoComplete={id === "name" ? "name" : id === "email" ? "email" : "off"}
          className="w-full rounded-2xl border border-line bg-white px-4 py-3 outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10" />
      )}
      {errors[id] && <p id={`${id}-err`} className="mt-1.5 text-sm text-red-700">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="card grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">{field("name", "Name")}{field("email", "Email", "email")}</div>
      {field("subject", "Subject")}
      {field("message", "Message")}
      <button type="submit" disabled={state === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto sm:justify-self-start">
        <Send size={16} aria-hidden /> {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite">
        {state === "sent" && <p className="flex items-center gap-2 rounded-2xl bg-green-50 p-4 text-sm font-medium text-green-800"><CheckCircle2 size={18} aria-hidden /> Thanks! Your message was sent.</p>}
        {state === "error" && <p className="flex items-center gap-2 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800"><AlertTriangle size={18} aria-hidden /> Something went wrong, and your message was not sent. Please email <a className="underline" href={`mailto:${email}`}>{email}</a> instead.</p>}
        {state === "unconfigured" && (
          <div className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
            <p className="flex items-center gap-2 font-semibold"><AlertTriangle size={18} aria-hidden /> Your message was NOT sent: the email service isn&apos;t set up yet.</p>
            <p className="mt-2">Site owner: create a free <a className="underline" href="https://resend.com" target="_blank" rel="noopener noreferrer">Resend</a> API key, then add <code className="font-mono">RESEND_API_KEY</code> to <code className="font-mono">.env.local</code> (or Vercel → Settings → Environment Variables) and restart. See <code className="font-mono">portfolio-content/README.md</code>.</p>
            <p className="mt-2">Meanwhile, you can email <a className="underline" href={`mailto:${email}`}>{email}</a> directly.</p>
          </div>
        )}
      </div>
    </form>
  );
}
