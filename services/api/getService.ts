import { api } from "./api";
import { getApiEndpoint } from "./urls";

export const getAppConfigGroup = () => {
  return api.get(getApiEndpoint("appConfigGroup"));
};
