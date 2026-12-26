export { budgetOptions as budgetBands } from "../../app/enquiry-options";
export const propertyTypes = ["Apartment", "Independent house", "Commercial", "Hospitality", "Other"] as const;
export const leadStatuses = ["New", "Contacted", "Qualified", "Consultation Scheduled", "Proposal Sent", "Converted", "Lost"] as const;
export const consultationStatuses = ["Pending", "Confirmed", "Rescheduled", "Completed", "Cancelled"] as const;
export const attributionKeys = ["source", "medium", "campaign", "term", "content"] as const;
export const defaultConsultationTypes = [
  { key: "online", label: "Online consultation", durationMinutes: 30, active: true },
  { key: "studio-visit", label: "Studio visit", durationMinutes: 60, active: true },
  { key: "site-visit", label: "Site visit", durationMinutes: 60, active: true },
];
export type Choice = { key: string; label: string };
export type SubmissionState = { error?: string; reference?: string };
