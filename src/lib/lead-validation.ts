export type LeadType = "contact" | "booking" | "proposal" | "newsletter";

export type LeadPayload = {
  type?: LeadType;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  business?: string;
  industry?: string;
  goals?: string;
  servicesRequired?: string;
  website?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeLead(input: unknown, type: LeadType): LeadPayload {
  const data = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};

  return {
    type,
    name: clean(data.name),
    company: clean(data.company),
    email: clean(data.email).toLowerCase(),
    phone: clean(data.phone),
    service: clean(data.service),
    budget: clean(data.budget),
    timeline: clean(data.timeline),
    message: clean(data.message),
    business: clean(data.business),
    industry: clean(data.industry),
    goals: clean(data.goals),
    servicesRequired: clean(data.servicesRequired),
    website: clean(data.website),
  };
}

export function validateLead(lead: LeadPayload, type: LeadType) {
  const errors: Record<string, string> = {};

  if (lead.website) {
    errors.website = "Spam protection triggered.";
  }

  if (type === "newsletter") {
    if (!lead.email || !emailPattern.test(lead.email)) {
      errors.email = "Enter a valid email address.";
    }
    return errors;
  }

  if (!lead.name || lead.name.length < 2) errors.name = "Enter your full name.";
  if (!lead.email || !emailPattern.test(lead.email)) errors.email = "Enter a valid email address.";
  if (!lead.phone || lead.phone.length < 7) errors.phone = "Enter a valid phone number.";
  if (!lead.budget) errors.budget = "Select a budget range.";
  if (!lead.timeline) errors.timeline = "Select a timeline.";

  if (type === "proposal") {
    if (!lead.business || lead.business.length < 2) errors.business = "Enter the business name.";
    if (!lead.industry) errors.industry = "Select an industry.";
    if (!lead.goals || lead.goals.length < 20) errors.goals = "Describe the business goals in at least 20 characters.";
    if (!lead.servicesRequired) errors.servicesRequired = "Select the services required.";
  } else {
    if (!lead.company || lead.company.length < 2) errors.company = "Enter your company or institution.";
    if (!lead.service) errors.service = "Select a service interest.";
    if (!lead.message || lead.message.length < 20) errors.message = "Share a brief message in at least 20 characters.";
  }

  return errors;
}
