"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  mobile: z
    .string()
    .trim()
    .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  subject: z.string().trim().min(3, "Please add a short subject").max(120),
  message: z.string().trim().min(10, "Please describe your query in at least 10 characters").max(1000),
});

type Values = z.infer<typeof contactSchema>;
type Errors = Partial<Record<keyof Values, string>>;

const initialValues: Values = { name: "", email: "", mobile: "", subject: "", message: "" };
const isStaticSite = process.env.NEXT_PUBLIC_STATIC_SITE === "true";

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => setStartedAt(Date.now()), []);

  const update =
    (field: keyof Values) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setErrors({});

    if (isStaticSite) {
      setStatus("error");
      setMessage("This GitHub Pages site cannot receive messages. Please call or email the institute office instead.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: honeypot, startedAt }),
      });
      const payload = (await response.json()) as { ok?: boolean; message?: string; errors?: Errors };
      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setStatus("error");
        setMessage(payload.message ?? "Your message could not be sent. Please call the office instead.");
        return;
      }
      setStatus("success");
      setValues(initialValues);
      setStartedAt(Date.now());
    } catch {
      setStatus("error");
      setMessage("A network error occurred. Please try again or call the institute office.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-forest/20 bg-white p-6 sm:p-8">
        <CheckCircle2 className="h-8 w-8 text-forest-soft" aria-hidden />
        <h3 className="mt-4 text-2xl">Message sent</h3>
        <p className="mt-2 text-sm leading-relaxed text-moss">
          Thank you for writing to the institute. The office will respond on the contact details you
          provided during working hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 border border-forest/20 px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Your name <span className="text-danger">*</span>
          </label>
          <input
            id="contact-name"
            className="field-input"
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="contact-mobile" className="field-label">
            Mobile number <span className="text-danger">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            inputMode="tel"
            className="field-input"
            value={values.mobile}
            onChange={update("mobile")}
            aria-invalid={Boolean(errors.mobile)}
            autoComplete="tel"
          />
          {errors.mobile ? <p className="field-error">{errors.mobile}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className="field-label">
            Email <span className="text-danger">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            className="field-input"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="field-label">
            Subject <span className="text-danger">*</span>
          </label>
          <input
            id="contact-subject"
            className="field-input"
            value={values.subject}
            onChange={update("subject")}
            aria-invalid={Boolean(errors.subject)}
          />
          {errors.subject ? <p className="field-error">{errors.subject}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="field-label">
            Message <span className="text-danger">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            className="field-input resize-y"
            value={values.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message ? <p className="field-error">{errors.message}</p> : null}
        </div>
        <div className="hidden" aria-hidden="true">
          <input
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            aria-label="Leave this field empty"
          />
        </div>
      </div>

      {status === "error" && message ? (
        <p className="mt-5 flex items-start gap-2 border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {message}
        </p>
      ) : null}

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-forest px-6 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden /> Send message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
