"use client";

import { QRCodeSVG } from "qrcode.react";

interface Props {
  open: boolean;
  onClose: () => void;
  value: string;
}

export default function QRModal({
  open,
  onClose,
  value
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="rounded-2xl bg-white p-8">
        <h2 className="mb-4 text-xl font-bold">
          Scan QR Code
        </h2>

        <QRCodeSVG
          value={value}
          size={220}
        />

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-primary py-2 text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}