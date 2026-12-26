"use client";

import { useRef, useState, type FormEvent } from "react";
import { submitHomeEnquiry } from "./enquiry-action";
import { budgetOptions, configurations, scopes } from "./enquiry-options";
import { ArrowUpRight } from "lucide-react";

const fields = [
  { name: "name", label: "Your name", autoComplete: "name", placeholder: "Full name" },
  { name: "contact", label: "Email or phone", autoComplete: "off", placeholder: "Email or mobile number" },
  { name: "location", label: "Project location", autoComplete: "address-level2", placeholder: "Locality and city" },
  { name: "configuration", label: "Property configuration", options: configurations },
  { name: "scope", label: "Project scope", options: scopes },
  { name: "budget", label: "Indicative budget (optional)", options: budgetOptions.map(([, label]) => label), optional: true },
];

type Errors = Record<string, string>;

function validateBrief(data: FormData, enabled: boolean): Errors {
  const errors: Errors = {};
  for (const field of fields) {
    if (!field.optional && !String(data.get(field.name) ?? "").trim()) errors[field.name] = field.options ? "Choose an option." : "Fill in this field.";
  }
  const contact = String(data.get("contact") ?? "").trim();
  const phone = contact.replace(/[ ()-]/g, "");
  if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^\+?\d{10,15}$/.test(phone)) {
    errors.contact = "Enter a valid email address or phone number.";
  }
  if (enabled && data.get("contactConsent") !== "on") errors.contactConsent = "Confirm that we may contact you about this enquiry.";
  return errors;
}

export function ConsultationForm({ enabled }: { enabled: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");
  const [failure, setFailure] = useState("");
  const [pending, setPending] = useState(false);
  const request = useRef<{ key: string; details: string } | null>(null);
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const brief = new FormData(form);
    if (inFlight.current) return;
    setFailure("");
    const nextErrors = validateBrief(brief, enabled);
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      form.querySelector<HTMLElement>("#brief-" + first)?.focus();
      return;
    }
    if (!enabled) {
      setSubmitted(true);
      return;
    }

    const details = JSON.stringify(Array.from(brief.entries()));
    if (request.current?.details !== details) request.current = { details, key: crypto.randomUUID() };
    brief.set("submissionKey", request.current.key);
    inFlight.current = true;
    setPending(true);
    try {
      const result = await submitHomeEnquiry(brief);
      if (result.reference) {
        setReference(result.reference);
        request.current = null;
        form.reset();
      } else {
        setFailure(result.error || "Unable to save your enquiry. Please try again.");
      }
    } catch {
      setFailure("Unable to reach the enquiry service. Please try again.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return <form className="consultation-form" noValidate onSubmit={submit} onChange={() => {
    if (submitted) setSubmitted(false);
    if (reference) setReference("");
    if (failure) setFailure("");
  }}>
    <div className="form-grid">{fields.map((field) => {
      const id = "brief-" + field.name;
      const attributes = { id, name: field.name, required: !field.optional, "aria-invalid": Boolean(errors[field.name]), "aria-describedby": errors[field.name] ? id + "-error" : undefined };
      return <div className="field" key={field.name}>
        <label htmlFor={id}>{field.label}</label>
        {field.options ? <select {...attributes} defaultValue="">
          <option value="">{field.optional ? "Select a range" : "Select an option"}</option>
          {field.options.map((option, index) => <option key={option} value={field.name === "budget" ? budgetOptions[index][0] : option}>{option}</option>)}
        </select> : <input {...attributes} autoComplete={field.autoComplete} placeholder={field.placeholder} maxLength={150} />}
        {errors[field.name] && <span className="field-error" id={id + "-error"}>{errors[field.name]}</span>}
      </div>;
    })}</div>
    <div className="field notes"><label htmlFor="brief-notes">Additional notes (optional)</label><textarea id="brief-notes" name="notes" rows={3} maxLength={1200} placeholder="What would you like to change about your space?" /></div>
    {enabled && <div className="consent-field">
      <label><input id="brief-contactConsent" type="checkbox" name="contactConsent" required aria-invalid={Boolean(errors.contactConsent)} aria-describedby={errors.contactConsent ? "consent-error" : undefined} /> I agree to be contacted about this enquiry.</label>
      {errors.contactConsent && <p id="consent-error" className="field-error">{errors.contactConsent}</p>}
    </div>}
    <button className="button primary" type="submit" disabled={pending}>{pending ? "Sending enquiry…" : enabled ? "Submit enquiry" : "Submit demo enquiry"} <ArrowUpRight size={17} /></button>
    {failure && <p className="form-note field-error" role="alert">{failure}</p>}
    <p className="form-note" role="status">{reference ? "Your enquiry was received. Reference: " + reference : submitted ? "Your details passed validation. No enquiry was sent." : enabled ? "Your details will be used to respond to your enquiry." : "Portfolio demo. This form does not send or store your details."}</p>
  </form>;
}