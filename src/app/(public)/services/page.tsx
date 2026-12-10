
import Link from "next/link";
import {
  ArrowRight,
  Construction,
  Droplets,
  Lightbulb,
  Recycle,
  ShieldCheck,
  Trees,
  Waves,
} from "lucide-react";

const services = [
  {
    title: "Road & Infrastructure",
    description:
      "Report damaged roads, broken sidewalks, potholes, and other infrastructure problems.",
    icon: Construction,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Water Supply",
    description:
      "Report water supply interruptions, leaking pipes, and other water-related issues.",
    icon: Droplets,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Waste Management",
    description:
      "Help maintain a clean city by reporting garbage collection and waste disposal problems.",
    icon: Recycle,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Street Lighting",
    description:
      "Report broken street lights and lighting problems in public areas.",
    icon: Lightbulb,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Drainage & Sewerage",
    description:
      "Report blocked drains, waterlogging, and drainage-related problems.",
    icon: Waves,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Public Safety",
    description:
      "Notify the relevant city authorities about public infrastructure and safety concerns.",
    icon: ShieldCheck,
    color: "bg-red-50 text-red-600",
  },
  {
    title: "Parks & Green Spaces",
    description:
      "Report maintenance problems involving parks, trees, and public green spaces.",
    icon: Trees,
    color: "bg-green-50 text-green-600",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
            CityCare Public Services
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Better Services for a
            <span className="text-blue-400"> Better City</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Discover city services and help improve your community by
            reporting problems to the appropriate authorities.
          </p>

          <Link
            href="/complaints/create"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Submit a Complaint
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              What We Handle
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Explore Our City Services
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              CityCare helps citizens report local issues and connect with
              the teams responsible for improving public services.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.color}`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-21 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <Link
                    href="/complaints/create"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Report an Issue
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-blue-600 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-bold">
              See a problem in your community?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
              Your report can help make your neighborhood cleaner, safer,
              and better for everyone.
            </p>

            <Link
              href="/complaints/create"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Submit a Complaint
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
