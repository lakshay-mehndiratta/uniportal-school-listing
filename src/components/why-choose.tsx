import {
  CheckCircle,
  Shield,
  Users
} from "lucide-react";

const items = [
  {
    icon: Shield,
    title: "Verified Schools"
  },
  {
    icon: Users,
    title: "Expert Guidance"
  },
  {
    icon: CheckCircle,
    title: "Easy Admissions"
  }
];

export default function WhyChoose() {
  return (
    <section
      id="why-us"
      className="bg-white py-20"
    >
      <div className="container-custom">
        <h2 className="section-title text-center">
          Why Choose UniPortal
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="card p-8 text-center"
            >
              <item.icon className="mx-auto mb-4 h-12 w-12 text-primary" />

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}