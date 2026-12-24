import { useRef, useState } from "react";
import { useFetchSearchResults } from "./lib/hooks/useFetchSearchResults";
import SearchCard from "./components/SearchCard";
import StatePage from "./components/StatePage";
import SearchBar from "./components/SearchBar";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

function App() {
  const [searchData, setSearchData] = useState<string>();
  const { handleFetchSearchResults, data, loading } = useFetchSearchResults();
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const searchResultRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll({
    container: searchResultRef,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsHeaderVisible(latest > 80);
  });

  return (
    <>
      <AnimatePresence>
        {isHeaderVisible && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed z-10 bg-[var(--background)] top-0 border-b-2 w-full flex items-center py-3 lg:px-3"
          >
            <div className="w-full flex items-center space-x-2 px-1 py-3 lg:justify-center lg:px-6 lg:items-center">
              <motion.h1
                layoutId="logo"
                className="font-[Oi] lg:left-10 lg:text-xl lg:fixed"
              >
                LookUp
              </motion.h1>

              <SearchBar
                searchData={searchData ?? ""}
                onSearchDataChange={setSearchData}
                onClick={handleFetchSearchResults}
              />
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <main
        className={`${isHeaderVisible ? "justify-end" : "justify-center"} h-screen flex flex-col items-center space-y-2 pt-2`}
      >
        <AnimatePresence>
          {!isHeaderVisible && (
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`${data ? "border-b-2" : ""} w-full flex flex-col items-center space-y-2 py-3`}
            >
              <div className="flex flex-col items-center space-y-1">
                <motion.h1 layoutId="logo" className="font-[Oi] text-4xl">
                  LookUp
                </motion.h1>
                <motion.p>Scan through the safari, that is the web.</motion.p>
              </div>
              <SearchBar
                searchData={searchData ?? ""}
                onSearchDataChange={setSearchData}
                onClick={handleFetchSearchResults}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <div
          ref={searchResultRef}
          className={`${isHeaderVisible && loading ? "h-[80%] border-x" : loading ? "h-3/4 border-x" : "h-auto"}  w-full px-2 py-3 overflow-y-auto flex flex-col items-start space-y-2 border-[var(--foreground)] lg:w-3/5`}
        >
          {loading ? (
            <StatePage type="loading" />
          ) : data?.results ? (
            data.results.length > 0 ? (
              data?.results.map(({ document_id, title, preview, url }) => (
                <SearchCard
                  key={document_id}
                  title={title}
                  preview={preview}
                  url={url}
                />
              ))
            ) : (
              <StatePage type="empty" />
            )
          ) : (
            <></>
          )}{" "}
        </div>
      </main>
    </>
  );
}

export default App;
