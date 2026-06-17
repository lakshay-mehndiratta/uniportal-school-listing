import { Search } from "lucide-react";
import { stats } from "@/data/stats";

interface HeroProps {
  search: string;
  onSearch: (value: string) => void;
}

export default function Hero({
  search,
  onSearch
}: HeroProps) {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-20 text-white">
      <div className="container-custom">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold">
            Find the Perfect School
          </h1>

          <p className="mb-8 text-lg text-blue-100">
            Compare top schools, ratings,
            fees, facilities and admissions
            all in one place.
          </p>

          <div className="mx-auto flex max-w-2xl items-center rounded-xl bg-white p-2">
            <Search className="mx-3 text-slate-400" />

            <input
              value={search}
              onChange={(e) =>
                onSearch(e.target.value)
              }
              placeholder="Search schools or cities..."
              className="w-full bg-transparent p-2 text-slate-900 outline-none"
            />
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/10 p-5 backdrop-blur"
              >
                <h3 className="text-3xl font-bold">
                  {item.value}
                </h3>

                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}