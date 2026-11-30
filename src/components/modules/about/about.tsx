
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ShieldCheck,
  Users,
  Target,
  CheckCircle2,
  MessageSquareText,
} from "lucide-react";

const features = [
  "Easy online complaint submission",
  "Real-time complaint status tracking",
  "Department-based complaint management",
  "Transparent communication",
];

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 text-black">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-gray-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <div className="animate-[fadeUp_0.8s_ease-out]">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
              <Building2 size={16} className="text-black" />
              About CityCare
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Making Our Cities
              <span className="block text-gray-400">
                Better for Everyone.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-500">
              CityCare is a smart citizen complaint management
              platform designed to connect people with city
              administration. We make reporting public problems
              easier and help departments manage complaints
              efficiently.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-gray-500">
              From road maintenance to waste management, our
              platform gives every citizen an opportunity to
              contribute to a cleaner, safer, and smarter city.
            </p>

            {/* Feature List */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-black"
                  />
                  <span className="text-sm font-medium text-gray-600">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Button */}
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-3 rounded-lg bg-black px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-gray-800"
            >
              Discover More
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Right Visual */}
          <div className="relative mx-auto w-full max-w-lg animate-[fadeIn_1s_ease-out]">

            <div className="absolute inset-5 rounded-full bg-gray-100 blur-3xl" />

            <div className="relative grid grid-cols-2 gap-4">

              {/* Main Card */}
              <div className="col-span-2 rounded-2xl border border-gray-200 bg-white p-7 shadow-xl shadow-black/[0.04] sm:p-9">

                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-black text-white">
                    <Building2 size={27} />
                  </div>

                  <span className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-500">
                    Citizen First
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-bold">
                  A Better Way to Care for Your City
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
                  Bringing citizens and city administration
                  together through simple and transparent
                  digital services.
                </p>

                <div className="mt-7 flex items-center gap-3 border-t border-gray-100 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                    <Users size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Community Driven
                    </p>
                    <p className="text-xs text-gray-400">
                      Working together for a better city
                    </p>
                  </div>
                </div>
              </div>

              {/* Mission Card */}
              <div className="rounded-2xl bg-black p-6 text-white transition duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
                  <Target size={22} />
                </div>

                <h3 className="mt-5 text-lg font-bold">
                  Our Mission
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Simplifying public services for every citizen.
                </p>
              </div>

              {/* Trust Card */}
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black shadow-sm">
                  <ShieldCheck size={22} />
                </div>

                <h3 className="mt-5 text-lg font-bold">
                  Our Promise
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Transparency, trust, and accountability.
                </p>
              </div>

            </div>

            {/* Floating Element */}
            <div className="absolute -right-3 top-1/3 hidden animate-bounce rounded-xl border border-gray-200 bg-white p-4 shadow-lg sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white">
                  <MessageSquareText size={18} />
                </div>

                <div>
                  <p className="text-xs font-bold">
                    Your Voice Matters
                  </p>
                  <p className="text-[11px] text-gray-400">
                    Make a difference
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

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
