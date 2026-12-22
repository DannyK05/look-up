import { motion } from "motion/react";

type SearchBarProps = {
  searchData: string;
  onSearchDataChange: (value: string) => void;
  onClick: (value: string) => void;
};
export default function SearchBar({
  searchData,
  onSearchDataChange,
  onClick,
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchData.trim();
    if (query) onClick(query);
  };

  return (
    <motion.form
      layoutId="search-bar"
      onSubmit={handleSubmit}
      className="group w-9/10 flex items-center px-2 py-1 gap-1 rounded-lg bg-white transition-transform duration-400 outline-[var(--foreground)] active:outline-1 focus-within:outline-2 focus-within:px-1 lg:w-1/2"
    >
      <input
        className="w-full outline-0 px-2 py-2 hide-search-cancel"
        type="search"
        placeholder="Search for anything..."
        value={searchData}
        onChange={(e) => onSearchDataChange(e.target.value)}
      />

      <button
        type="submit"
        className="w-30 h-full px-2 py-1 rounded-lg font-bold text-white bg-[var(--foreground)]"
      >
        Search
      </button>
    </motion.form>
  );
}
