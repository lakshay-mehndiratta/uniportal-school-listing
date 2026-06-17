"use client";

import Image from "next/image";
import { useState } from "react";

import {
  MapPin,
  Star,
  IndianRupee,
  QrCode
} from "lucide-react";

import QRModal from "./qr-modal";

import { School } from "@/types/school";
import { formatCurrency } from "@/lib/utils";

interface Props {
  school: School;
}

export default function SchoolCard({
  school
}: Props) {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      <div className="card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <div className="relative h-56">
          <Image
            src={school.image}
            alt={school.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="min-h-[64px] text-xl font-bold">
              {school.name}
            </h3>

            <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold">
              {school.board}
            </span>
          </div>

          <div className="mb-2 flex items-center gap-2 text-slate-600">
            <MapPin size={16} />
            {school.city}
          </div>

          <div className="mb-2 flex items-center gap-2">
            <Star
              size={16}
              className="text-yellow-500"
            />
            {school.rating}
          </div>

          <div className="mb-4 flex items-center gap-2">
            <IndianRupee size={16} />
            {formatCurrency(
              school.fees
            )}
          </div>

          <p className="mb-6 line-clamp-3 text-sm text-slate-600">
            {school.description}
          </p>

          <div className="mt-auto flex gap-3">
            <a
              href={school.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-lg bg-primary py-3 text-center text-white"
            >
              Visit
            </a>

            <button
              onClick={() =>
                setOpen(true)
              }
              className="rounded-lg border p-3"
            >
              <QrCode />
            </button>
          </div>
        </div>
      </div>

      <QRModal
        open={open}
        onClose={() =>
          setOpen(false)
        }
        value={school.qrLink}
      />
    </>
  );
}