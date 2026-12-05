
"use client";

import { useState } from "react";
import {
  Search,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  CalendarDays,
} from "lucide-react";
import PublicPageHeader from "@/components/public/PublicPageHeader";

interface Complaint {
  trackingId: string;
  subject: string;
  status: string;
  category: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

const steps = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "COMPLETED",
];

export default function TrackComplaintPage() {
  const [trackingId, setTrackingId] = useState("");
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!trackingId.trim()) {
      setError("Please enter your complaint tracking ID.");
      return;
    }

    setLoading(true);
    setError("");
    setComplaint(null);

    try {
      // Connect your real complaint tracking endpoint here.
      // Example only: GET /complaints/track/:trackingId
      setError(
        "Tracking API is not connected yet. Connect this form to your backend tracking endpoint."
      );
    } catch {
      setError("Unable to find this complaint. Please check your tracking ID.");
    } finally {
      setLoading(false);
    }
  };

  const currentStep = complaint
    ? steps.indexOf(complaint.status)
    : -1;

  return (
    <>
      <PublicPageHeader
        badge="Complaint Tracking"
        title="Track your complaint."
        description="Stay informed about your submitted complaint and follow its progress from submission to resolution."
      />

      <main className="min-h-125 bg-zinc-50 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100">
              <ClipboardList size={27} className="text-zinc-900" />
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-zinc-950">
                Find your complaint
              </h2>
              <p className="mt-2 text-sm text-zinc-500">
                Enter the tracking ID provided when you submitted your complaint.
              </p>
            </div>

            <form
              onSubmit={handleTrack}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <input
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter complaint tracking ID"
                className="min-w-0 flex-1 rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-zinc-900"
              />
              <button
                disabled={loading}
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-950 px-6 py-3 font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
              >
                <Search size={18} />
                {loading ? "Searching..." : "Track complaint"}
              </button>
            </form>

            {error && (
              <div className="mt-5 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                <AlertCircle size={18} className="shrink-0" />
                {error}
              </div>
            )}
          </section>

          {complaint && (
            <section className="mt-7 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Tracking ID
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-zinc-950">
                    {complaint.trackingId}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-500">
                    {complaint.subject}
                  </p>
                </div>

                <span className="h-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                  {complaint.status.replaceAll("_", " ")}
                </span>
              </div>

              <div className="mt-7 grid gap-4 border-y border-zinc-100 py-5 sm:grid-cols-2">
                <div className="flex gap-3">
                  <MapPin className="text-zinc-400" size={19} />
                  <div>
                    <p className="text-xs text-zinc-400">Location</p>
                    <p className="mt-1 text-sm font-medium text-zinc-800">
                      {complaint.address}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CalendarDays className="text-zinc-400" size={19} />
                  <div>
                    <p className="text-xs text-zinc-400">Submitted</p>
                    <p className="mt-1 text-sm font-medium text-zinc-800">
                      {complaint.createdAt}
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="mb-6 mt-7 font-bold text-zinc-950">
                Complaint progress
              </h4>

              <div className="space-y-5">
                {steps.map((step, index) => {
                  const complete = index <= currentStep;

                  return (
                    <div key={step} className="flex items-center gap-4">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full ${
                          complete
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-zinc-100 text-zinc-400"
                        }`}
                      >
                        {complete ? (
                          <CheckCircle2 size={19} />
                        ) : (
                          <Clock size={18} />
                        )}
                      </div>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            complete ? "text-zinc-950" : "text-zinc-400"
                          }`}
                        >
                          {step.replaceAll("_", " ")}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
