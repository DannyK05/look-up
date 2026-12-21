import { useQueryClient } from "@tanstack/react-query";
import { fetchSearchResults } from "../../api/query/search";
import { useState } from "react";
import type { TSearchResults } from "../../api/query/types";

export const useFetchSearchResults = () => {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TSearchResults | undefined>(undefined);

  const handleFetchSearchResults = async (q: string) => {
    setLoading(true);
    try {
      const response = await queryClient.query({
        queryKey: ["search", q],
        queryFn: () => fetchSearchResults(q),
      });
      setData(response);
    } catch (error) {
      console.error("Error fetching search results:", error);
    } finally {
      setLoading(false);
    }
  };
  return { handleFetchSearchResults, data, loading };
};
