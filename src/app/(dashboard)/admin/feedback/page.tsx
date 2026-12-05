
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
} from "lucide-react";
import { useDeleteFeedback, useFeedbacks } from "@/hooks/feedback.hook";


function getArray(response: any): any[] {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.result)) return response.data.result;
  if (Array.isArray(response?.result)) return response.result;
  return [];
}

function formatDate(date?: string) {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getRating(feedback: any): number {
  return Number(feedback.rating ?? feedback.rate ?? 0);
}

export default function FeedbacksPage() {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("ALL");

  const {
    data: feedbackResponse,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useFeedbacks();

  const deleteFeedback = useDeleteFeedback();

  const feedbacks = getArray(feedbackResponse);

  const filteredFeedbacks = useMemo(() => {
    return feedbacks.filter((feedback) => {
      const userName =
        feedback.user?.name ||
        feedback.userName ||
        feedback.name ||
        "";

      const comment =
        feedback.comment ||
        feedback.message ||
        feedback.description ||
        "";

      const complaintTitle =
        feedback.complaint?.title ||
        feedback.complaintTitle ||
        "";

      const searchText = search.toLowerCase();

      const matchesSearch =
        userName.toLowerCase().includes(searchText) ||
        comment.toLowerCase().includes(searchText) ||
        complaintTitle.toLowerCase().includes(searchText);

      const rating = getRating(feedback);

      const matchesRating =
        ratingFilter === "ALL" ||
        rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [feedbacks, search, ratingFilter]);

  const averageRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce(
            (total, feedback) => total + getRating(feedback),
            0
          ) / feedbacks.length
        ).toFixed(1)
      : "0.0";

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (confirmed) {
      deleteFeedback.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm font-medium text-red-600">
          Failed to load feedbacks.
        </p>
        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Feedback Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage citizen feedback.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Feedback</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {feedbacks.length}
              </h2>
            </div>
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
              <MessageSquare className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Average Rating</p>
              <div className="mt-2 flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  {averageRating}
                </h2>
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-yellow-50 p-2.5 text-yellow-600">
              <Star className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by user, complaint or comment..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-gray-400"
          />
        </div>

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400"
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
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <h2 className="font-semibold text-gray-900">
            Citizen Feedback
          </h2>
          <span className="text-xs text-gray-500">
            {filteredFeedbacks.length} results
          </span>
        </div>

        {filteredFeedbacks.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
            <MessageCircle className="mb-3 h-10 w-10 text-gray-300" />
            <h3 className="font-medium text-gray-700">
              No feedback found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or rating filter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredFeedbacks.map((feedback) => {
              const rating = getRating(feedback);

              return (
                <div
                  key={feedback.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    {/* User and Date */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                          <User className="h-4 w-4" />
                        </div>

                        <span className="text-sm font-semibold text-gray-900">
                          {feedback.user?.name ||
                            feedback.userName ||
                            feedback.name ||
                            "Anonymous"}
                        </span>
                      </div>

                      <span className="flex items-center gap-1 text-xs text-gray-500">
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

                      <span className="ml-1 text-xs font-medium text-gray-600">
                        {rating}/5
                      </span>
                    </div>

                    {/* Complaint */}
                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                      <ClipboardList className="h-3.5 w-3.5" />
                      Complaint:{" "}
                      {feedback.complaint?.title ||
                        feedback.complaintTitle ||
                        "Not specified"}
                    </p>

                    {/* Comment */}
                    <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-gray-700">
                      {feedback.comment ||
                        feedback.message ||
                        feedback.description ||
                        "No comment provided."}
                    </p>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(feedback.id)}
                    disabled={deleteFeedback.isPending}
                    title="Delete feedback"
                    className="flex w-fit items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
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
