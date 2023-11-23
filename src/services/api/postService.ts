import { api, getApiEndpoint } from ".";
import { NewsletterDataType, ContactDataType } from "../../types";
export const subscribeNewsletter = (postData: NewsletterDataType) => {
  return api.post(getApiEndpoint("newsletter"), postData);
};
export const submitContactForm = (postData: ContactDataType) => {
  return api.post(getApiEndpoint("contact"), postData);
};
