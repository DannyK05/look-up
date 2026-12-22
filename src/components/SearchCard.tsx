import { motion } from "motion/react";

type SearchCardProps = {
  title: string;
  preview: string;
  url: string;
};

export default function SearchCard({ title, preview, url }: SearchCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
      className="w-full p-4 border-b-2 border-[var(--foreground)] pointer hover:scale-[1.02] transition-transform duration-200"
    >
      <h2 className="font-bold text-base capitalize mb-2 hover:underline">
        <a href={url} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      </h2>
      <p className="text-sm">{preview}</p>
      <a
        className="text-xs text-blue-500 hover:underline"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read more
      </a>
    </motion.div>
  );
}
