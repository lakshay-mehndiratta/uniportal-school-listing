import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="container-custom flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <GraduationCap className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold">
            UniPortal
          </span>
        </Link>

        <nav className="hidden gap-8 md:flex">
          <a href="#schools">Schools</a>
          <a href="#why-us">Why Us</a>
          <a href="#faq">FAQ</a>
        </nav>

        <button className="rounded-lg bg-primary px-4 py-2 text-white">
          Apply Now
        </button>
      </div>
    </header>
  );
}