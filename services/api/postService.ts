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
