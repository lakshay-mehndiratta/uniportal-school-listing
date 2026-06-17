export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 text-white">
      <div className="container-custom">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-xl font-bold">
              UniPortal
            </h3>

            <p className="text-slate-400">
              Helping parents discover
              the best schools for their
              children.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-2 text-slate-400">
              <li>Schools</li>
              <li>FAQ</li>
              <li>Admissions</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">
              Contact
            </h4>

            <p className="text-slate-400">
              support@uniportal.com
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-slate-500">
          © 2025 UniPortal. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}