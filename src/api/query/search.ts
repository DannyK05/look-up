import { ENDPOINTS } from "../../lib/constants";
import { generateValidUrl } from "../helper";

export async function fetchSearchResults(query: string) {
  try {
    const response = await fetch(
      generateValidUrl(ENDPOINTS.search, `q=${query}`),
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching search results:", error);
    throw error;
  }
}
