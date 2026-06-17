import {
  boards,
  cities
} from "@/lib/constants";

import { FilterState } from "@/types/filter";

interface Props {
  filters: FilterState;
  setFilters: React.Dispatch<
    React.SetStateAction<FilterState>
  >;
}

export default function Filters({
  filters,
  setFilters
}: Props) {
  return (
    <div className="card sticky top-24 p-6">
      <h2 className="mb-5 text-xl font-bold">
        Filters
      </h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Board
          </label>

          <select
            value={filters.board}
            onChange={(e) =>
              setFilters({
                ...filters,
                board: e.target.value
              })
            }
            className="w-full rounded-lg border p-3"
          >
            <option value="">
              All Boards
            </option>

            {boards.map((board) => (
              <option
                key={board}
                value={board}
              >
                {board}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            City
          </label>

          <select
            value={filters.city}
            onChange={(e) =>
              setFilters({
                ...filters,
                city: e.target.value
              })
            }
            className="w-full rounded-lg border p-3"
          >
            <option value="">
              All Cities
            </option>

            {cities.map((city) => (
              <option
                key={city}
                value={city}
              >
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Minimum Rating
          </label>

          <input
            type="range"
            min={0}
            max={5}
            step={0.5}
            value={filters.minRating}
            onChange={(e) =>
              setFilters({
                ...filters,
                minRating: Number(
                  e.target.value
                )
              })
            }
            className="w-full"
          />

          <p className="mt-1 text-sm">
            {filters.minRating}+
          </p>
        </div>
      </div>
    </div>
  );
}