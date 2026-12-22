import { motion } from "motion/react";

export default function StatePage({
  type,
}: {
  type: "loading" | "empty" | "error";
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col items-center justify-center space-y-2"
    >
      {type === "loading" ? (
        <div className="loader"></div>
      ) : type === "empty" ? (
        <p>What you are searching for has not been crawled yet.</p>
      ) : (
        <p>An error occurred</p>
      )}
    </motion.div>
  );
}
