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
  title: string;
  description: string;
  target_career_stages: string[];
  target_categories: string[];
  email: string;
  additional_info?: string;
};

export const requestCircle = (postData: RequestCircleDataType) => {
  return api.post(getApiEndpoint("requestCircle"), postData);
};