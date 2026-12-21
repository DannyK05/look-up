import { useState } from "react";
import { useFetchSearchResults } from "./lib/hooks/useFetchSearchResults";
import SearchCard from "./components/SearchCard";
import StatePage from "./components/StatePage";

function App() {
  const [searchData, setSearchData] = useState<string>();
  const { handleFetchSearchResults, data, loading } = useFetchSearchResults();

  return (
    <>
      <main className="h-screen flex flex-col items-center justify-center space-y-2 pt-2">
        <div className="w-4/5 flex flex-col items-center space-y-2">
          <h1 className="font-[Oi] text-4xl">LookUp</h1>
          <p>Scan through the safari, that is the web.</p>
          <div className="w-1/2 h-10 flex items-center px-1 space-1 rounded-lg bg-white">
            <input
              className="w-full outline-0 px-2 hide-search-cancel"
              type="search"
              placeholder="Search for anything...."
              value={searchData}
              onChange={(e) => setSearchData(e.target.value)}
            />
            <button
              onClick={() => searchData && handleFetchSearchResults(searchData)}
              className="w-30 px-2 py-1 rounded-lg  font-bold text-white bg-[var(--foreground)]"
            >
              Search
            </button>
          </div>
        </div>

        {loading ? (
          <StatePage type="loading" />
        ) : data?.results ? (
          data.results.length > 0 ? (
            <div className="w-3/5 h-3/4 px-2 py-3 overflow-y-auto flex flex-col items-start space-y-2">
              {data?.results.map(({ document_id, title, preview, url }) => (
                <SearchCard
                  key={document_id}
                  title={title}
                  preview={preview}
                  url={url}
                />
              ))}
            </div>
          ) : (
            <StatePage type="empty" />
          )
        ) : (
          <></>
        )}
      </main>
    </>
  );
}

export default App;
