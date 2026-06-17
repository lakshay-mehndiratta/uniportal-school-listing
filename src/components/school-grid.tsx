import SchoolCard from "./school-card";
import { School } from "@/types/school";

interface Props {
  schools: School[];
}

export default function SchoolGrid({
  schools
}: Props) {
  if (!schools.length) {
    return (
      <div className="card p-12 text-center">
        <h2 className="text-2xl font-bold">
          No schools found
        </h2>

        <p className="mt-3 text-slate-600">
          Try changing filters.
        </p>
      </div>
    );
  }

  return (
    <div
      id="schools"
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {schools.map((school) => (
        <SchoolCard
          key={school.id}
          school={school}
        />
      ))}
    </div>
  );
}