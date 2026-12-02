import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiries.functions";

const projectTypes = [
  "Business website",
  "Web application",
  "E-commerce website",
  "Restaurant & café website",
  "Real estate website",
  "Portfolio website",
  "Landing page",
  "Custom digital solution",
];

export function ContactForm({ initialProject }: { initialProject?: string | undefined }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedName, setSubmittedName] = useState("");
  const sendEnquiry = useServerFn(submitEnquiry);
  const options = initialProject && !projectTypes.includes(initialProject) ? [initialProject, ...projectTypes] : projectTypes;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const input = {
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? ""),
      businessName: String(values.get("businessName") ?? ""),
      projectType: String(values.get("projectType") ?? ""),
      requirements: String(values.get("requirements") ?? ""),
      website: String(values.get("website") ?? ""),
    };
    const parsed = enquirySchema.safeParse(input);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("idle");
      const firstField = Object.keys(nextErrors)[0];
      if (firstField) (form.elements.namedItem(firstField) as HTMLElement | null)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      await sendEnquiry({ data: parsed.data });
      setSubmittedName(parsed.data.name);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[32rem] flex-col items-center justify-center text-center" role="status">
        <span className="flex size-20 items-center justify-center rounded-full bg-mint text-foreground"><CheckCircle2 size={38} /></span>
        <h3 className="mt-7 font-display text-3xl font-bold tracking-[-0.04em]">Thank you{submittedName ? `, ${submittedName}` : ""}.</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">Your project enquiry has been saved. NEXT WEB now has your requirements and can follow up using the email you provided.</p>
        <button type="button" className="btn btn-outline mt-7" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  const fieldError = (name: keyof EnquiryInput) => errors[name] ? <p id={`${name}-error`} className="mt-2 text-xs font-medium text-destructive">{errors[name]}</p> : null;
  const invalid = (name: keyof EnquiryInput) => errors[name] ? true : undefined;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Project enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Name <span className="text-coral">*</span>
          <input className="form-field mt-2" name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} required aria-invalid={invalid("name")} aria-describedby={errors["name"] ? "name-error" : undefined} />
          {fieldError("name")}
        </label>
        <label className="text-sm font-semibold">Email <span className="text-coral">*</span>
          <input className="form-field mt-2" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={255} required aria-invalid={invalid("email")} aria-describedby={errors["email"] ? "email-error" : undefined} />
          {fieldError("email")}
        </label>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Business name <span className="font-normal text-muted-foreground">(optional)</span>
          <input className="form-field mt-2" name="businessName" type="text" autoComplete="organization" placeholder="Your business" maxLength={120} aria-invalid={invalid("businessName")} aria-describedby={errors["businessName"] ? "businessName-error" : undefined} />
          {fieldError("businessName")}
        </label>
        <label className="text-sm font-semibold">Project type <span className="text-coral">*</span>
          <select className="form-field mt-2" name="projectType" defaultValue={initialProject ?? ""} required aria-invalid={invalid("projectType")} aria-describedby={errors["projectType"] ? "projectType-error" : undefined}>
            <option value="" disabled>Choose a project type</option>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          {fieldError("projectType")}
        </label>
      </div>
      <label className="mt-5 block text-sm font-semibold">Project requirements <span className="text-coral">*</span>
        <textarea className="form-field mt-2 min-h-36 resize-y" name="requirements" placeholder="Tell us about your goals, pages, features and what you want to create…" maxLength={3000} required aria-invalid={invalid("requirements")} aria-describedby={errors["requirements"] ? "requirements-error" : undefined} />
        {fieldError("requirements")}
      </label>
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      {status === "error" && <p className="mt-5 rounded-xl bg-destructive/10 p-4 text-sm leading-6 text-destructive" role="alert">Your enquiry couldn’t be saved. Please try again, or email <a className="font-bold underline" href="mailto:manabsuttradhar@gmail.com">manabsuttradhar@gmail.com</a>.</p>}
      <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? <><LoaderCircle className="animate-spin" size={17} />Saving enquiry…</> : <>Send enquiry <Send size={16} /></>}
      </button>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">Your details are used only to respond to your project enquiry.</p>
    </form>
  );
}
