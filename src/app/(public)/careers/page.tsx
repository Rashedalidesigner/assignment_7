
import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, Users } from "lucide-react";
import ApplySection from "@/components/public/ApplySection";

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mx-auto mt-12 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
              <Users size={16} />
              Careers at CityCare
            </span>

            <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Build a Better City
              <span className="text-blue-400"> With Us</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Join our team and contribute your skills to improve public
              services, support citizens, and create positive change in
              your community.
            </p>
          </div>
        </div>
      </section>

      <ApplySection />

      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <BriefcaseBusiness size={27} />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            Your Skills Can Make a Difference
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Whether you work in city administration or provide technical
            services, your contribution helps build a better community.
          </p>
        </div>
      </section>
    </main>
  );
}
