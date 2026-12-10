
"use client";

import { useMemo, useState } from "react";

import {
  MessageSquare,
  Search,
  Star,
  Trash2,
  RefreshCw,
  User,
  CalendarDays,
  ClipboardList,
  Loader2,
  MessageCircle,
  AlertCircle,
} from "lucide-react";

import {
  useDeleteFeedback,
  useFeedbacks,
} from "@/hooks/feedback.hook";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/util/showError"; 

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type DataRecord = Record<string, unknown>;

type Feedback = {
  id?: string;
  rating?: unknown;
  rate?: unknown;
  comment?: unknown;
  message?: unknown;
  description?: unknown;
  userName?: unknown;
  name?: unknown;
  createdAt?: unknown;
  complaintTitle?: unknown;
  user?: {
    name?: unknown;
  };
  complaint?: {
    title?: unknown;
  };
};

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

function isRecord(value: unknown): value is DataRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getText(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : "";
}

function getFeedback(value: unknown): Feedback | null {
  if (!isRecord(value)) return null;

  const user = isRecord(value.user) ? value.user : undefined;
  const complaint = isRecord(value.complaint)
    ? value.complaint
    : undefined;

  return {
    id: getText(value.id) || undefined,
    rating: value.rating,
    rate: value.rate,
    comment: value.comment,
    message: value.message,
    description: value.description,
    userName: value.userName,
    name: value.name,
    createdAt: value.createdAt,
    complaintTitle: value.complaintTitle,
    user: user ? { name: user.name } : undefined,
    complaint: complaint
      ? { title: complaint.title }
      : undefined,
  };
}

function getArray(response: unknown): Feedback[] {
  if (Array.isArray(response)) {
    return response
      .map(getFeedback)
      .filter((item): item is Feedback => item !== null);
  }

  if (!isRecord(response)) return [];

  const data = response.data;

  if (Array.isArray(data)) {
    return data
      .map(getFeedback)
      .filter((item): item is Feedback => item !== null);
  }

  if (isRecord(data)) {
    const nestedData = data.data;
    const nestedResult = data.result;

    if (Array.isArray(nestedData)) {
      return nestedData
        .map(getFeedback)
        .filter((item): item is Feedback => item !== null);
    }

    if (Array.isArray(nestedResult)) {
      return nestedResult
        .map(getFeedback)
        .filter((item): item is Feedback => item !== null);
    }
  }

  if (Array.isArray(response.result)) {
    return response.result
      .map(getFeedback)
      .filter((item): item is Feedback => item !== null);
  }

  return [];
}

function getUserName(feedback: Feedback): string {
  return (
    getText(feedback.user?.name) ||
    getText(feedback.userName) ||
    getText(feedback.name) ||
    "Anonymous"
  );
}

function getComment(feedback: Feedback): string {
  return (
    getText(feedback.comment) ||
    getText(feedback.message) ||
    getText(feedback.description) ||
    "No comment provided."
  );
}

function getComplaintTitle(feedback: Feedback): string {
  return (
    getText(feedback.complaint?.title) ||
    getText(feedback.complaintTitle) ||
    "Not specified"
  );
}

function getRating(feedback: Feedback): number {
  const value = Number(feedback.rating ?? feedback.rate ?? 0);

  if (!Number.isFinite(value)) return 0;

  return Math.min(5, Math.max(0, Math.round(value)));
}

function formatDate(date: unknown): string {
  if (typeof date !== "string" && typeof date !== "number") {
    return "N/A";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/* -------------------------------------------------------------------------- */
/*                              Feedbacks Page                               */
/* -------------------------------------------------------------------------- */

export default function FeedbacksPage() {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("ALL");

  const {
    data: feedbackResponse,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useFeedbacks();

  const deleteFeedback = useDeleteFeedback();

  const feedbacks = useMemo(
    () => getArray(feedbackResponse),
    [feedbackResponse]
  );

  /* ------------------------------ Search Filter -------------------------- */

  const filteredFeedbacks = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return feedbacks.filter((feedback) => {
      const userName = getUserName(feedback).toLowerCase();
      const comment = getComment(feedback).toLowerCase();
      const complaintTitle = getComplaintTitle(feedback).toLowerCase();

      const matchesSearch =
        userName.includes(searchText) ||
        comment.includes(searchText) ||
        complaintTitle.includes(searchText);

      const rating = getRating(feedback);

      const matchesRating =
        ratingFilter === "ALL" ||
        rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [feedbacks, search, ratingFilter]);

  /* ------------------------------ Statistics ----------------------------- */

  const averageRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce(
            (total, feedback) => total + getRating(feedback),
            0
          ) / feedbacks.length
        ).toFixed(1)
      : "0.0";

  /* ------------------------------- Handlers ------------------------------- */

  const handleDelete = (id?: string) => {
    if (!id) {
      toast.add({
        title: "Delete Failed",
        description: "Feedback ID is missing.",
        type: "error",
      });
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (!confirmed) return;

    deleteFeedback.mutate(id, {
      onSuccess: () => {
        toast.add({
          title: "Feedback Deleted",
          description: "Feedback has been deleted successfully.",
          type: "success",
        });

        void refetch();
      },

      onError: (error: unknown) => {
        toast.add({
          title: "Delete Failed",
          description: getErrorMessage(
            error,
            "Unable to delete feedback. Please try again."
          ),
          type: "error",
        });
      },
    });
  };

  const handleRetry = () => {
    void refetch();
  };

  /* -------------------------------- Loading ------------------------------- */

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />

          <p className="mt-3 text-sm text-gray-500">
            Loading feedbacks...
          </p>
        </div>
      </div>
    );
  }

  /* --------------------------------- Error -------------------------------- */

  if (isError) {
    return (
      <div className="flex min-h-100 items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30">
          <AlertCircle className="mx-auto h-10 w-10 text-red-500" />

          <h2 className="mt-3 text-lg font-bold text-red-700 dark:text-red-400">
            Failed to Load Feedbacks
          </h2>

          <p className="mt-2 text-sm leading-6 text-red-600 dark:text-red-300">
            {getErrorMessage(
              error,
              "Unable to load feedbacks. Please check your internet connection and try again."
            )}
          </p>

          <button
            type="button"
            onClick={handleRetry}
            disabled={isFetching}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isFetching ? "animate-spin" : ""
              }`}
            />

            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        </div>
      </div>
    );
  }

  /* --------------------------------- UI ----------------------------------- */

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Feedback Management
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            View and manage citizen feedback.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isFetching}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              isFetching ? "animate-spin" : ""
            }`}
          />

          {isFetching ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Background Refetch Error */}
      {isFetching === false && isError === false && (
        <></>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Feedback
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {feedbacks.length}
              </h2>
            </div>

            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <MessageSquare className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Average Rating
              </p>

              <div className="mt-2 flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {averageRating}
                </h2>

                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-yellow-50 p-2.5 text-yellow-600 dark:bg-yellow-950 dark:text-yellow-400">
              <Star className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-950 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by user, complaint or comment..."
            className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 outline-none focus:border-blue-400 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />
        </div>

        <select
          value={ratingFilter}
          onChange={(event) => setRatingFilter(event.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
        >
          <option value="ALL">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
      </div>

      {/* Feedback List */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Citizen Feedback
          </h2>

          <span className="text-xs text-gray-500 dark:text-gray-400">
            {filteredFeedbacks.length} results
          </span>
        </div>

        {filteredFeedbacks.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
            <MessageCircle className="mb-3 h-10 w-10 text-gray-300" />

            <h3 className="font-medium text-gray-700 dark:text-gray-200">
              No feedback found
            </h3>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {feedbacks.length === 0
                ? "No citizen feedback is available yet."
                : "Try changing your search or rating filter."}
            </p>

            {search || ratingFilter !== "ALL" ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setRatingFilter("ALL");
                }}
                className="mt-3 text-sm font-medium text-blue-600 hover:underline"
              >
                Clear Filters
              </button>
            ) : null}
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredFeedbacks.map((feedback, index) => {
              const rating = getRating(feedback);

              return (
                <div
                  key={feedback.id || `feedback-${index}`}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    {/* User and Date */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                          <User className="h-4 w-4" />
                        </div>

                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {getUserName(feedback)}
                        </span>
                      </div>

                      <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(feedback.createdAt)}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="mt-2 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={`h-4 w-4 ${
                            index < rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}

                      <span className="ml-1 text-xs font-medium text-gray-600 dark:text-gray-400">
                        {rating}/5
                      </span>
                    </div>

                    {/* Complaint */}
                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <ClipboardList className="h-3.5 w-3.5" />

                      Complaint: {getComplaintTitle(feedback)}
                    </p>

                    {/* Comment */}
                    <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-gray-700 dark:text-gray-300">
                      {getComment(feedback)}
                    </p>
                  </div>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => handleDelete(feedback.id)}
                    disabled={
                      deleteFeedback.isPending || !feedback.id
                    }
                    title="Delete feedback"
                    className="flex w-fit items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950"
                  >
                    {deleteFeedback.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}

                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
