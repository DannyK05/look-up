export default function StatePage({
  type,
}: {
  type: "loading" | "empty" | "error";
}) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-2">
      {type === "loading" ? (
        <div className="loader"></div>
      ) : type === "empty" ? (
        <p>What you are searching for might not be crawled yet.</p>
      ) : (
        <p>An error occurred</p>
      )}
    </div>
  );
}
