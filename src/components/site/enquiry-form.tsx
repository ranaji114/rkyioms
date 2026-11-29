"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { enquirySchema, emptyEnquiry, QUALIFICATIONS, type EnquiryFormValues } from "@/lib/validation";
import { whatsappHref } from "@/lib/utils";

type Errors = Partial<Record<keyof EnquiryFormValues, string>>;
const isStaticSite = process.env.NEXT_PUBLIC_STATIC_SITE === "true";

export function EnquiryForm({
  courses,
  whatsapp,
}: {
  courses: string[];
  whatsapp: string;
}) {
  const [values, setValues] = useState<EnquiryFormValues>(emptyEnquiry);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    setStartedAt(Date.now());
    if (courses.length > 0) {
      setValues((current) => ({
        ...current,
        course: courses.includes(current.course) ? current.course : courses[0],
      }));
    }
  }, [courses]);

  const update = (field: keyof EnquiryFormValues) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const whatsappLink = useMemo(
    () =>
      whatsappHref(
        whatsapp,
        `Hello RKYIOMS, I would like to enquire about D.Pharm admission.\nName: ${values.name || "-"}\nQualification: ${values.qualification || "-"}`,
      ),
    [whatsapp, values.name, values.qualification],
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof EnquiryFormValues;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus("error");
      setMessage("Please correct the highlighted fields and try again.");
      return;
    }

    setErrors({});

    if (isStaticSite) {
      setStatus("error");
      setMessage("This GitHub Pages site cannot receive forms. Please call the office or continue on WhatsApp.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: honeypot, startedAt }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors as Errors);
        }
        setStatus("error");
        setMessage(payload.message ?? "We could not submit your enquiry. Please try again or call the office.");
        return;
      }

      setReference(payload.id ? payload.id.slice(0, 8).toUpperCase() : "");
      setStatus("success");
      setValues({ ...emptyEnquiry, course: courses[0] ?? emptyEnquiry.course });
      setStartedAt(Date.now());
    } catch {
      setStatus("error");
      setMessage("A network error occurred. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-forest/20 bg-white p-6 sm:p-8">
        <CheckCircle2 className="h-8 w-8 text-forest-soft" aria-hidden />
        <h3 className="mt-4 text-2xl text-ink">Enquiry received</h3>
        <p className="mt-2 text-sm leading-relaxed text-moss">
          Thank you. The institute office has recorded your enquiry and will contact you on the mobile
          number provided. Please keep your 10+2 marksheet and JEECUP details ready.
        </p>
        {reference ? (
          <p className="mt-4 inline-block border border-line bg-cream px-3 py-1.5 text-xs tracking-wide text-ink">
            Reference: <strong className="font-semibold">{reference}</strong>
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-forest-deep"
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center gap-2 border border-forest/20 px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="field-label">
            Student name <span className="text-danger">*</span>
          </label>
          <input
            id="enq-name"
            name="name"
            className="field-input"
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            placeholder="Full name as on marksheet"
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="enq-father" className="field-label">
            Father&apos;s name <span className="text-danger">*</span>
          </label>
          <input
            id="enq-father"
            name="fatherName"
            className="field-input"
            value={values.fatherName}
            onChange={update("fatherName")}
            aria-invalid={Boolean(errors.fatherName)}
            autoComplete="off"
          />
          {errors.fatherName ? <p className="field-error">{errors.fatherName}</p> : null}
        </div>

        <div>
          <label htmlFor="enq-mobile" className="field-label">
            Mobile number <span className="text-danger">*</span>
          </label>
          <input
            id="enq-mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            className="field-input"
            value={values.mobile}
            onChange={update("mobile")}
            aria-invalid={Boolean(errors.mobile)}
            autoComplete="tel"
            placeholder="10-digit mobile number"
          />
          {errors.mobile ? <p className="field-error">{errors.mobile}</p> : null}
        </div>

        <div>
          <label htmlFor="enq-email" className="field-label">
            Email
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            className="field-input"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            placeholder="Optional"
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="enq-qualification" className="field-label">
            Highest qualification <span className="text-danger">*</span>
          </label>
          <select
            id="enq-qualification"
            name="qualification"
            className="field-input"
            value={values.qualification}
            onChange={update("qualification")}
            aria-invalid={Boolean(errors.qualification)}
          >
            <option value="">Select qualification</option>
            {QUALIFICATIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.qualification ? <p className="field-error">{errors.qualification}</p> : null}
        </div>

        <div>
          <label htmlFor="enq-course" className="field-label">
            Course of interest <span className="text-danger">*</span>
          </label>
          <select
            id="enq-course"
            name="course"
            className="field-input"
            value={values.course}
            onChange={update("course")}
            aria-invalid={Boolean(errors.course)}
          >
            {courses.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
            <option value="Other / general enquiry">Other / general enquiry</option>
          </select>
          {errors.course ? <p className="field-error">{errors.course}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-address" className="field-label">
            Address <span className="text-danger">*</span>
          </label>
          <input
            id="enq-address"
            name="address"
            className="field-input"
            value={values.address}
            onChange={update("address")}
            aria-invalid={Boolean(errors.address)}
            autoComplete="street-address"
            placeholder="Village / town, district, state, PIN"
          />
          {errors.address ? <p className="field-error">{errors.address}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="field-label">
            Message
          </label>
          <textarea
            id="enq-message"
            name="message"
            rows={4}
            className="field-input resize-y"
            value={values.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
            placeholder="Anything you would like the institute office to know (optional)"
          />
          {errors.message ? <p className="field-error">{errors.message}</p> : null}
        </div>

        {/* Spam trap: hidden from people, tempting for bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="enq-website">Website</label>
          <input
            id="enq-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>
      </div>

      {status === "error" && message ? (
        <p className="mt-5 flex items-start gap-2 border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {message}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.7rem] leading-relaxed text-moss">
          Your details are used only to respond to this admission enquiry. See our{" "}
          <a href="/privacy" className="underline decoration-line-dark underline-offset-2 hover:text-forest">
            privacy policy
          </a>
          .
        </p>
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
              <Send className="h-4 w-4" aria-hidden /> Submit enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
