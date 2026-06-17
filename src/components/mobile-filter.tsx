"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

export default function MobileFilter({
  children
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mb-4 flex items-center gap-2 rounded-lg border bg-white px-4 py-3 lg:hidden"
      >
        <SlidersHorizontal />
        Filters
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div className="absolute right-0 top-0 h-full w-80 bg-white p-4">
            <button
              onClick={() =>
                setOpen(false)
              }
              className="mb-4"
            >
              Close
            </button>

            {children}
          </div>
        </div>
      )}
    </>
  );
}