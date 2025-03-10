const REMOTE_URL =
  process.env.NEXT_PUBLIC_REMOTE_URL || "https://gps.careerlink.ai/";

const apiEndpoints = {
  contact: "api/v1/contact-us/",
  appConfigGroup: "api/v1/app-config-group/",
};

export type EndpointsType = keyof typeof apiEndpoints;
export function getRemoteUrl(): string {
  return REMOTE_URL;
}
export function getApiEndpoint(endpoint: EndpointsType) {
  return apiEndpoints[endpoint];
}
