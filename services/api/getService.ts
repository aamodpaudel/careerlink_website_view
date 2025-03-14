import { api } from "./api";
import { getApiEndpoint } from "./urls";

export const getAppConfigGroup = () => {
  return api.get(getApiEndpoint("appConfigGroup"));
};

export const getFeaturedGroups = ({ group_type }: { group_type: string }) => {
  return api.get(getApiEndpoint("featuredGroups"), {
    params: {
      group_type,
    },
  });
};
