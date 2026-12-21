function App() {
  return (
    <>
      <main className="h-screen flex flex-col items-center justify-center space-y-2">
        <div className="w-4/5 flex flex-col items-center space-y-2">
          <h1 className="font-[Oi] text-4xl">LookUp</h1>
          <p>Scan through the safari, that is the web.</p>
          <div className="w-1/2 h-10 flex items-center px-1 space-1 rounded-lg bg-white">
            <input
              className="w-full outline-0 px-2 hide-search-cancel"
              type="search"
              placeholder="Search for anything...."
            />
            <button className="w-30 px-2 py-1 rounded-lg  font-bold text-white bg-[var(--foreground)]">
              Search
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
