import { API_URL } from "../lib/constants";

export function generateValidUrl(endpoint: string, param?: string) {
  if (!API_URL) {
    throw new Error("API_URL is missing");
  }
  const url = new URL(endpoint, API_URL);

  if (!param) {
    return url;
  }

  return `${url}?${param}`;
}
