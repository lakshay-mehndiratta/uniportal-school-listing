"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";

export default function FAQ() {
  const [active, setActive] =
    useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-slate-50 py-20"
    >
      <div className="container-custom max-w-4xl">
        <h2 className="section-title text-center">
          Frequently Asked Questions
        </h2>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="card overflow-hidden"
            >
              <button
                onClick={() =>
                  setActive(
                    active === index
                      ? null
                      : index
                  )
                }
                className="flex w-full items-center justify-between p-5"
              >
                <span className="font-medium">
                  {faq.question}
                </span>

                <ChevronDown />
              </button>

              {active === index && (
                <div className="px-5 pb-5 text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}