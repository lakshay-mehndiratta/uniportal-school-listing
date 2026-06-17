import type { Metadata } from "next";
import "./globals.css";

export const metadata = {
  title:
    "UniPortal | School Listing Platform",
  description:
    "Discover and compare India's top schools.",
  metadataBase: new URL(
    "https://uniportal.vercel.app"
  ),
  openGraph: {
    title:
      "UniPortal School Listing",
    description:
      "Find the best schools.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}