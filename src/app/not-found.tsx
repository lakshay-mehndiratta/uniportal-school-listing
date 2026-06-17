import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold">
        404
      </h1>

      <p className="text-slate-600">
        Page not found.
      </p>

      <Link
        href="/"
        className="rounded-lg bg-blue-600 px-5 py-3 text-white"
      >
        Back Home
      </Link>
    </div>
  );
}