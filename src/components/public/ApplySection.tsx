
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  HardHat,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

const applicationOptions = [
  {
    title: "Apply as Staff",
    description:
      "Join our city management team and help coordinate public services, manage complaints, and improve your community.",
    href: "/apply-staff",
    icon: BriefcaseBusiness,
    features: [
      "Work with city departments",
      "Manage and coordinate complaints",
      "Build a better community",
    ],
    label: "Staff Application",
  },
  {
    title: "Apply as Technician",
    description:
      "Use your technical skills to solve community problems, respond to service requests, and make a real difference.",
    href: "/apply-technician",
    icon: Wrench,
    features: [
      "Handle assigned service requests",
      "Use your technical expertise",
      "Help maintain city services",
    ],
    label: "Technician Application",
  },
];

export default function ApplySection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <Users size={16} />
            Join Our Team
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Make a Difference in
            <span className="text-blue-600"> Your Community</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Be part of building a better city. Apply today as a staff member or
            technician and help us deliver better public services.
          </p>
        </div>

        {/* Application cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {applicationOptions.map((option, index) => {
            const Icon = option.icon;

            return (
              <div
                key={option.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-9"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-50 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={30} />
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                      {option.label}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-slate-900">
                    {option.title}
                  </h3>

                  <p className="mt-3 min-h-18 text-sm leading-7 text-slate-600 sm:text-base">
                    {option.description}
                  </p>

                  <div className="my-7 h-px bg-slate-100" />

                  <ul className="space-y-4">
                    {option.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm font-medium text-slate-700"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <ShieldCheck size={15} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={option.href}
                    className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
                  >
                    Apply Now
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center sm:flex-row">
          <HardHat size={18} className="text-slate-500" />
          <p className="text-sm text-slate-500">
            Ready to serve your community? Start your application today.
          </p>
        </div>
      </div>
    </section>
  );
}
