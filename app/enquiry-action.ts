"use server";

import { z } from "zod";
import { field } from "../features/office/input";
import { submitEnquiry } from "../features/office/actions";
import { budgetOptions, configurations, scopes } from "./enquiry-options";

const brief = z.object({
  configuration: z.enum(configurations),
  scope: z.enum(scopes),
  budget: z.enum(budgetOptions.map(([key]) => key)),
  notes: z.string().max(1200),
});

export async function submitHomeEnquiry(form: FormData) {
  const details = brief.safeParse({
    configuration: field(form, "configuration"),
    scope: field(form, "scope"),
    budget: field(form, "budget") || "discuss",
    notes: field(form, "notes"),
  });
  if (!details.success) return { error: "Check your property, project scope and budget details." };

  const contact = field(form, "contact");
  const mapped = new FormData();
  for (const key of ["name", "location", "contactConsent", "submissionKey"]) mapped.set(key, field(form, key));
  mapped.set(contact.includes("@") ? "email" : "phone", contact);
  mapped.set("propertyType", details.data.configuration === "Other" ? "Other" : "Apartment");
  mapped.set("budgetBand", details.data.budget);
  mapped.set("requirements", [
    "Property configuration: " + details.data.configuration,
    "Project scope: " + details.data.scope,
    details.data.notes,
  ].filter(Boolean).join("\n"));

  return submitEnquiry({}, mapped);
}