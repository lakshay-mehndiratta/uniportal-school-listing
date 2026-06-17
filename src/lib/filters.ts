import { School } from "@/types/school";

interface FilterOptions {
  search: string;
  board: string;
  city: string;
  minRating: number;
  maxFees: number;
}

export function filterSchools(
  schools: School[],
  filters: FilterOptions
) {
  return schools.filter((school) => {
    const matchesSearch =
      school.name
        .toLowerCase()
        .includes(filters.search.toLowerCase()) ||
      school.city
        .toLowerCase()
        .includes(filters.search.toLowerCase());

    const matchesBoard =
      filters.board === "" ||
      school.board === filters.board;

    const matchesCity =
      filters.city === "" ||
      school.city === filters.city;

    const matchesRating =
      school.rating >= filters.minRating;

    const matchesFees =
      school.fees <= filters.maxFees;

    return (
      matchesSearch &&
      matchesBoard &&
      matchesCity &&
      matchesRating &&
      matchesFees
    );
  });
}