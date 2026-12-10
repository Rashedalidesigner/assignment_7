
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  MessageSquareText,
  Building2,
  MapPin,
  CheckCircle2,
  Compass,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white text-black">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-gray-100 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-gray-100 blur-3xl" />

      <div className="relative mx-auto grid min-h-170 max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-24">
        {/* Left Content */}
        <div className="animate-[fadeUp_0.8s_ease-out]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Smart City Complaint Management
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Make Your City
            <span className="mt-2 block text-gray-400">
              Better Together.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
            Your voice matters. Report city problems and connect with your
            local administration to build a cleaner, safer, and smarter
            community.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="group inline-flex items-center gap-3 rounded-lg bg-black px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-gray-800"
            >
              Submit a Complaint
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/services"
              className="group inline-flex items-center gap-3 rounded-lg border border-gray-300 px-6 py-4 text-sm font-semibold text-black transition-all duration-300 hover:border-black hover:bg-gray-50"
            >
              <Compass size={18} />
              Explore Our Services
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Features */}
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-5 border-t border-gray-200 pt-8">
            <div className="flex items-center gap-3">
              <ShieldCheck size={21} className="text-black" />
              <span className="text-sm font-medium text-gray-600">
                Secure Platform
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MessageSquareText size={21} className="text-black" />
              <span className="text-sm font-medium text-gray-600">
                Easy Reporting
              </span>
            </div>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative mx-auto w-full max-w-md animate-[fadeIn_1s_ease-out]">
          {/* Background Shape */}
          <div className="absolute inset-5 rounded-full bg-gray-100 blur-3xl" />

          <div className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-black/6 sm:p-8">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-6">
              <div>
                <p className="text-sm text-gray-400">
                  Welcome to CityCare
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  Complaint Overview
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
                <Building2 size={23} />
              </div>
            </div>

            {/* Location Card */}
            <div className="mt-6 flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white shadow-sm">
                <MapPin size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Your Community
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Make a difference in your city
                </p>
              </div>
            </div>

            {/* Complaint Items */}
            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-gray-100 p-4 transition hover:border-gray-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">
                    Road Maintenance
                  </span>
                  <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700">
                    In Progress
                  </span>
                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-2/3 rounded-full bg-black" />
                </div>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 transition hover:border-gray-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">
                    Waste Management
                  </span>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Resolved
                  </span>
                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-full rounded-full bg-black" />
                </div>
              </div>

              <div className="rounded-xl border border-gray-100 p-4 transition hover:border-gray-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">
                    Street Lighting
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    Submitted
                  </span>
                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-1/3 rounded-full bg-black" />
                </div>
              </div>
            </div>

            {/* Bottom Card */}
            <div className="mt-6 rounded-xl bg-black p-5 text-white">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={23} />
                <p className="text-sm font-semibold">
                  Every Voice Matters
                </p>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-300">
                Together, we can create a better city for everyone.
              </p>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -right-3 top-20 hidden animate-bounce rounded-xl border border-gray-200 bg-white p-4 shadow-lg sm:block">
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">
                Trusted Platform
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 h-px w-full bg-gray-200" />

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(25px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
