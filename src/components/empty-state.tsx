import { SearchX } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="card flex flex-col items-center p-12 text-center">
      <SearchX
        size={60}
        className="mb-4 text-slate-400"
      />

      <h2 className="text-2xl font-bold">
        No Schools Found
      </h2>

      <p className="mt-2 text-slate-500">
        Try adjusting your filters.
      </p>
    </div>
  );
}