import { api } from "./api";
import { getApiEndpoint } from "./urls";
export type ContactDataType = {
  name: string;
  email: string;
  message: string;
};

export const submitContactForm = (postData: ContactDataType) => {
  return api.post(getApiEndpoint("contact"), postData);
};

export type NewsletterDataType = {
  email: string;
};

export const subscribeToNewsletter = (postData: NewsletterDataType) => {
  return api.post(getApiEndpoint("newsletter"), postData);
};

export type RequestCircleDataType = {
  email: string;
  name: string;
  role: string;
  urgency: string;
  goal: string;
  real_world_problems_to_solve: string;
  ai_usage: string;
  ai_hours: string;
  learning_modality: string;

};

export const requestCircle = (postData: RequestCircleDataType) => {
  return api.post(getApiEndpoint("requestCircle"), postData);
};

export type JobRequestDataType = {
  // Organization Information
  organization_name?: string;
  contact_name?: string;
  email?: string;
  phone?: string;
  organization_type?: string;
  website?: string;

  // Project Details
  project_title?: string;
  project_description?: string;
  project_goals?: string;

  // Resource Requirements
  team_size?: string;
  duration?: string;
  start_timeline?: string;

  // Budget & Compensation
  budget_range?: string;
  compensation_type?: string;

  // Mentor & Support
  mentor_name?: string;
  mentor_role?: string;
  mentor_email?: string;

  // Technical Requirements
  required_skills?: string;
  preferred_background?: string;

  // Additional Information
  additional_notes?: string;
};

export const submitJobRequest = (postData: JobRequestDataType) => {
  return api.post(getApiEndpoint("jobRequest"), postData);
};