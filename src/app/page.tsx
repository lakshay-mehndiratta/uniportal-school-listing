"use client";

import { useMemo, useState } from "react";

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Filters from "@/components/filters";
import SchoolGrid from "@/components/school-grid";
import WhyChoose from "@/components/why-choose";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";

import { schools } from "@/data/schools";
import { filterSchools } from "@/lib/filters";
import { defaultFilters } from "@/lib/defaultFilters";

export default function HomePage() {
  const [filters, setFilters] =
    useState(defaultFilters);

  const filteredSchools = useMemo(() => {
    return filterSchools(schools, filters);
  }, [filters]);

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <Hero
        search={filters.search}
        onSearch={(value) =>
          setFilters({
            ...filters,
            search: value
          })
        }
      />

      <section className="container-custom py-10">
        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside>
            <Filters
              filters={filters}
              setFilters={setFilters}
            />
          </aside>

          <section>
            <SchoolGrid
              schools={filteredSchools}
            />
          </section>
        </div>
      </section>

      <WhyChoose />

      <FAQ />

      <Footer />
    </main>
  );
}