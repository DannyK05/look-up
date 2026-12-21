import { useQuery } from "@tanstack/react-query";
import { fetchSearchResults } from "../../api/query/search";

export const useFetchSearchResults = (q: string) =>
  useQuery({
    queryKey: ["search", q],
    queryFn: () => fetchSearchResults(q),
  });
