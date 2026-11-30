"use client";

import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  MessageSquareText,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-black text-white">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-white/[0.06] blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/[0.04] blur-[100px]" />
      </div>

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-24">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <div className="animate-[fadeUp_0.8s_ease-out]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-gray-300">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Smart City Complaint Management
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Make Your City
              <span className="mt-2 block text-gray-400">
                Better Together.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Report problems, track complaints, and connect with your city
              administration. Your voice can make a real difference in
              building a better community.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="group inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 font-semibold text-black transition-all duration-300 hover:bg-gray-200"
              >
                Submit a Complaint
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/track-complaint"
                className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                Track Complaint
              </Link>
            </div>

            {/* Trust Information */}
            <div className="mt-14 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-gray-300" size={22} />
                <span className="text-sm text-gray-400">
                  Secure & Reliable
                </span>
              </div>

              <div className="flex items-center gap-3">
                <MessageSquareText className="text-gray-300" size={22} />
                <span className="text-sm text-gray-400">
                  Easy Reporting
                </span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative mx-auto w-full max-w-md animate-[fadeIn_1s_ease-out]">
            <div className="absolute inset-0 rounded-3xl bg-white/[0.05] blur-3xl" />

            <div className="relative rounded-2xl border border-white/10 bg-[#111111] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-gray-500">CityCare Dashboard</p>
                  <h3 className="mt-1 text-lg font-semibold">
                    Complaint Overview
                  </h3>
                </div>

                <div className="rounded-xl bg-white/10 p-3">
                  <MapPin size={22} />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      Road Maintenance
                    </span>
                    <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs text-yellow-400">
                      In Progress
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-white" />
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      Waste Management
                    </span>
                    <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-400">
                      Resolved
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-green-400" />
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      Street Lighting
                    </span>
                    <span className="rounded-full bg-blue-400/10 px-3 py-1 text-xs text-blue-400">
                      Submitted
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-1/3 rounded-full bg-blue-400" />
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-white p-5 text-black">
                <p className="text-sm font-medium text-gray-600">
                  Your Voice Matters
                </p>
                <p className="mt-1 text-xl font-bold">
                  Together, We Build Better Cities.
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -right-4 top-16 hidden animate-bounce rounded-xl border border-white/10 bg-[#1c1c1c] px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} />
                <span className="text-sm font-medium">Trusted Platform</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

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
            transform: translateX(20px);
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
