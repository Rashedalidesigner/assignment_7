
import Link from "next/link";
import {
  Trash2,
  Construction,
  Droplets,
  Lightbulb,
  TreePine,
  ShieldCheck,
  ArrowRight,
  MapPin,
} from "lucide-react";
import PublicPageHeader from "@/components/public/PublicPageHeader";

const services = [
  {
    title: "Waste Management",
    code: "WMD",
    description:
      "Report garbage collection problems, overflowing bins, and illegal waste dumping.",
    icon: Trash2,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Roads & Infrastructure",
    code: "RID",
    description:
      "Report damaged roads, potholes, broken footpaths, and drainage infrastructure.",
    icon: Construction,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Water & Drainage",
    code: "WATER",
    description:
      "Submit complaints about water supply, blocked drains, and waterlogging.",
    icon: Droplets,
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    title: "Street Lighting",
    code: "LIGHT",
    description:
      "Report broken streetlights, dark streets, and public lighting problems.",
    icon: Lightbulb,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Environmental Protection",
    code: "EPD",
    description:
      "Report pollution, environmental hazards, and unauthorized dumping.",
    icon: TreePine,
    color: "bg-green-50 text-green-700",
  },
  {
    title: "Public Safety",
    code: "SAFETY",
    description:
      "Report public infrastructure hazards and other non-emergency safety concerns.",
    icon: ShieldCheck,
    color: "bg-violet-50 text-violet-700",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PublicPageHeader
        badge="CityCare Services"
        title="City services made easier."
        description="Explore city services, report local problems, and help make your community cleaner, safer, and better."
      />

      <main className="bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Our departments
              </p>
              <h2 className="mt-2 text-2xl font-bold text-zinc-950 sm:text-3xl">
                Explore available services
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-zinc-500">
              Choose the relevant service to submit your complaint to the
              appropriate department.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.code}
                  className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${service.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {service.code}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-zinc-950">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-16 text-sm leading-6 text-zinc-500">
                    {service.description}
                  </p>

                  <Link
                    href={`/complaints?service=${encodeURIComponent(service.code)}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:gap-3"
                  >
                    Submit complaint <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <section className="bg-zinc-50 px-4 py-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-2xl border border-zinc-200 bg-white p-8 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-100">
              <MapPin size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-950">
                Have a problem in your area?
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                Submit a complaint and let the responsible department handle it.
              </p>
            </div>
          </div>

          <Link
            href="/complaints"
            className="rounded-lg bg-zinc-950 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Submit a complaint
          </Link>
        </div>
      </section>
    </>
  );
}
