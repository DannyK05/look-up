import { ENDPOINTS } from "../../lib/constants";
import { generateValidUrl } from "../helper";
import type { TSearchResults } from "./types";

export async function fetchSearchResults(
  query: string,
): Promise<TSearchResults> {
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
