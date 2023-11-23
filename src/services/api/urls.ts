const REMOTE_URL = import.meta.env.VITE_API_ENDPOINT;

const apiEndpoints = {
  contact: "api/v1/contact-us/",
  newsletter: "api/v1/newsletter/",
};

export type EndpointsType = keyof typeof apiEndpoints;
export function getRemoteUrl(): string {
  return REMOTE_URL;
}
export function getApiEndpoint(endpoint: EndpointsType) {
  return apiEndpoints[endpoint];
}
