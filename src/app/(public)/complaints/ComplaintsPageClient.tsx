
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ClipboardList,
  Clock,
  CheckCircle2,
  ShieldCheck,
  FileText,
  MapPin,
  MessageSquare,
  X,
  Sparkles,
} from "lucide-react";
import ComplaintsForm from "./ComplaintsForm";

const steps = [
  {
    number: "01",
    title: "Submit your complaint",
    description:
      "Describe the problem, select a category and provide its location.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Department review",
    description:
      "Your complaint is reviewed and forwarded to the responsible department.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Work in progress",
    description:
      "Assigned staff and technicians work to resolve the reported issue.",
    icon: Clock,
  },
  {
    number: "04",
    title: "Problem resolved",
    description:
      "Follow the progress and receive updates until your complaint is resolved.",
    icon: CheckCircle2,
  },
];

export default function ComplaintsPageClient() {
  const [showForm, setShowForm] = useState(false);

  const openForm = () => {
    setShowForm(true);

    setTimeout(() => {
      document
        .getElementById("complaint-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const closeForm = () => {
    setShowForm(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="bg-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-zinc-950 px-4 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-300">
              <Sparkles size={14} />
              CityCare Citizen Support
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your voice can make a
              <span className="text-zinc-400"> better city.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
              Report city problems, request public services and help us
              create a cleaner, safer and better community. Every complaint
              matters.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                onClick={openForm}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                Report a Problem
                <ArrowRight size={17} />
              </button>

              <Link
                href="/track-complaint"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Track Complaint
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-6 text-xs text-zinc-400">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} />
                Citizen focused
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                Track progress
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} />
                Transparent process
              </span>
            </div>
          </div>

          {/* Hero Information Card */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/6 p-6 shadow-2xl backdrop-blur sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-zinc-400">
                    Citizen complaint portal
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    Make your city better
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-zinc-950">
                  <MessageSquare size={23} />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: "Report local issues",
                    description: "Tell us where the problem exists.",
                  },
                  {
                    icon: ClipboardList,
                    title: "Department assignment",
                    description: "Your complaint reaches the right team.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Follow resolution",
                    description: "Stay updated throughout the process.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/4 p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <Icon size={19} />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={openForm}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                Get Started
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-b border-zinc-100 bg-zinc-50 px-4 py-12">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Easy Reporting
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Simple complaint submission
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
              <ClipboardList size={21} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Organized Management
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Department-based handling
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
              <Clock size={21} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Progress Tracking
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Follow your complaint status
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              Simple process
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              How CityCare works
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-500">
              From reporting a problem to getting it resolved, we make
              the process simple and transparent.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-zinc-200">
                      {step.number}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
                      <Icon size={21} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-base font-bold text-zinc-950">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-zinc-950 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Have a problem in your area?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">
            Don't wait. Report the issue today and help make your
            community a better place.
          </p>

          <button
            onClick={openForm}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Submit a Complaint
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* Complaint Form - Opens on Button Click */}
      {showForm && (
        <section
          id="complaint-form"
          className="scroll-mt-20 border-t border-zinc-200 bg-zinc-50 px-4 py-12"
        >
          <div className="mx-auto max-w-3xl">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Citizen Portal
                </p>
                <h2 className="mt-1 text-xl font-bold text-zinc-950">
                  Report your problem
                </h2>
              </div>

              <button
                onClick={closeForm}
                aria-label="Close complaint form"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition hover:bg-zinc-100"
              >
                <X size={18} />
              </button>
            </div>

            <ComplaintsForm />

          </div>
        </section>
      )}

      {/* Bottom Track Section */}
      <section className="border-t border-zinc-100 px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h3 className="font-bold text-zinc-950">
              Already submitted a complaint?
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              Check your complaint status using your tracking ID.
            </p>
          </div>

          <Link
            href="/track-complaint"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
          >
            Track Complaint
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
