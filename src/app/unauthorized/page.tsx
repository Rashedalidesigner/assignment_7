
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ShieldX,
  ArrowLeft,
  Home,
  LockKeyhole,
  ShieldAlert,
} from "lucide-react";

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8">

      {/* Background */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />

      {/* Compact Card */}
      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">

        {/* Header */}
        <div className="flex flex-col items-center bg-linear-to-br from-red-50 to-orange-50 px-6 pb-5 pt-7">

          <div className="relative mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100">
              <ShieldX
                size={36}
                strokeWidth={1.7}
                className="text-red-500"
              />
            </div>

            <div className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-white bg-red-500 text-white">
              <LockKeyhole size={12} />
            </div>
          </div>

          <span className="mb-2 rounded-full bg-red-100 px-3 py-1 text-[10px] font-bold tracking-widest text-red-600">
            ERROR 403
          </span>

          <h1 className="text-center text-2xl font-extrabold text-gray-900">
            Access Denied
          </h1>

          <p className="mt-2 max-w-xs text-center text-xs leading-5 text-gray-500">
            You don't have permission to access the Admin Panel.
          </p>
        </div>

        {/* Content */}
        <div className="p-5">

          {/* Warning */}
          <div className="flex gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3">
            <ShieldAlert
              size={17}
              className="mt-0.5 shrink-0 text-amber-600"
            />

            <div>
              <p className="text-xs font-semibold text-amber-800">
                Restricted Area
              </p>

              <p className="mt-1 text-[11px] leading-4 text-amber-700">
                Contact your administrator if you believe this is a mistake.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <ArrowLeft size={15} />
              Go Back
            </button>

            <Link
              href="/"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              <Home size={15} />
              Back to Home
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 bg-gray-50 px-5 py-3 text-center">
          <p className="text-[10px] text-gray-400">
            Protected by{" "}
            <span className="font-semibold text-gray-600">
              CityCare Security
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
