
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MapPin,
  Send,
  X,
} from "lucide-react";

import { useLocations } from "@/hooks/location.hook";
import { useCreateComplaint } from "@/hooks/complaint.hook";
import { getErrorMessage } from "@/util/showError";

type Priority = "LOW" | "NORMAL" | "HIGH" | "URGENT";

interface Zone {
  id: string;
  name: string;
  zoonnumber: number;
}

interface ComplaintsFormProps {
  onClose?: () => void;
}

// Handles plain arrays, { data: [] }, and { data: { data: [] } }.
function extractZones(response: unknown): Zone[] {
  if ( Array.isArray(response)) {
    return response as Zone[];
  }

  if (!response || typeof response !== "object") {
    return [];
  }

  const result = response as {
    data?: unknown;
  };

  if (Array.isArray(result.data)) {
    return result.data as Zone[];
  }

  if (result.data && typeof result.data === "object") {
    const nested = result.data as {
      data?: unknown;
    };

    if (Array.isArray(nested.data)) {
      return nested.data as Zone[];
    }
  }

  return [];
}

export default function ComplaintsForm({
  onClose,
}: ComplaintsFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [priority, setPriority] = useState<Priority>("NORMAL");

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  const [locationError, setLocationError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  const {
    data: locationResponse,
    isLoading: locationsLoading,
    isError: locationsError,
    refetch: refetchLocations,
  } = useLocations();

  const createMutation = useCreateComplaint();

  const zones = extractZones(locationResponse);

  // Revoke old preview URLs when the preview changes or component unmounts.
  useEffect(() => {
    if (!preview) return;

    return () => {
      URL.revokeObjectURL(preview);
    };
  }, [preview]);

  // Clear form messages when the user starts editing.
  const clearMessages = () => {
    setFormError("");
    setSuccessMessage("");
  };

  // Get current GPS location.
  const getCurrentLocation = () => {
    setLocationError("");
    setFormError("");

    if (!navigator.geolocation) {
      setLocationError(
        "Geolocation is not supported by your browser.",
      );
      return;
    }

    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLocationError("");
        setIsGettingLocation(false);
      },
      (error) => {
        let message =
          "Unable to get your location. Please allow location permission and try again.";

        switch (error.code) {
          case error.PERMISSION_DENIED:
            message =
              "Location permission denied. Please allow location access in your browser settings.";
            break;

          case error.POSITION_UNAVAILABLE:
            message =
              "Your current location is unavailable. Please try again.";
            break;

          case error.TIMEOUT:
            message =
              "The location request timed out. Please try again.";
            break;
        }

        setLocationError(message);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  };

  // Handle image selection.
  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    clearMessages();

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setFormError("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    const maxFileSize = 5 * 1024 * 1024;

    if (selectedFile.size > maxFileSize) {
      setFormError("Image size must be less than 5MB.");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  // Remove selected image.
  const removeImage = () => {
    setFile(null);
    setPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    clearMessages();
  };

  // Reset form after successful submission.
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setZoneId("");
    setPriority("NORMAL");
    setFile(null);
    setPreview("");
    setLatitude(null);
    setLongitude(null);
    setLocationError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Submit complaint.
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (submittingRef.current || createMutation.isPending) {
      return;
    }

    clearMessages();

    if (!title.trim()) {
      setFormError("Please enter a complaint title.");
      return;
    }

    if (!description.trim()) {
      setFormError("Please enter a complaint description.");
      return;
    }

    if (!zoneId) {
      setFormError("Please select your zone.");
      return;
    }

    if (!file) {
      setFormError("Please upload a complaint image.");
      return;
    }

    if (latitude === null || longitude === null) {
      setFormError("Please capture your current GPS location.");
      return;
    }

    if (locationsError) {
      setFormError(
        "Unable to load zones. Please retry before submitting.",
      );
      return;
    }

    submittingRef.current = true;

    try {
      await createMutation.mutateAsync({
        title: title.trim(),
        description: description.trim(),
        zoneId,
        priority,
        latitude,
        longitude,
        file,
      });

      setSuccessMessage(
        "Your complaint has been submitted successfully.",
      );

      resetForm();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error: unknown) {
      setFormError(
        getErrorMessage(
          error,
          "Failed to submit your complaint. Please try again.",
        ),
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const isSubmitting =
    createMutation.isPending || submittingRef.current;

  return (
    <div
      id="complaint-form"
      className="mx-auto w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8"
    >
      {/* Header */}
      <div className="mb-7 flex items-start justify-between gap-4">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            CityCare Services
          </span>

          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            Submit a Complaint
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Report a city issue and help us make your community better.
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Success Message */}
      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          <CheckCircle2 size={20} className="shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Error Message */}
      {formError && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Complaint Title */}
        <div>
          <label
            htmlFor="complaint-title"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Complaint Title *
          </label>

          <input
            id="complaint-title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              clearMessages();
            }}
            placeholder="e.g. Broken road near my home"
            maxLength={150}
            required
            disabled={isSubmitting}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="complaint-description"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Description *
          </label>

          <textarea
            id="complaint-description"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              clearMessages();
            }}
            placeholder="Describe the problem in detail..."
            rows={5}
            maxLength={5000}
            required
            disabled={isSubmitting}
            className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
          />
        </div>

        {/* Zone */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="complaint-zone"
              className="block text-sm font-semibold text-gray-700"
            >
              Select Your Zone *
            </label>

            {locationsError && (
              <button
                type="button"
                onClick={() => {
                  setFormError("");
                  void refetchLocations();
                }}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Retry
              </button>
            )}
          </div>

          <select
            id="complaint-zone"
            value={zoneId}
            onChange={(event) => {
              setZoneId(event.target.value);
              clearMessages();
            }}
            disabled={
              locationsLoading || locationsError || isSubmitting
            }
            required
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          >
            <option value="">
              {locationsLoading
                ? "Loading zones..."
                : locationsError
                  ? "Unable to load zones"
                  : zones.length === 0
                    ? "No zones available"
                    : "Select your zone"}
            </option>

            {zones.map((zone) => (
              <option key={zone.id} value={zone.id}>
                {zone.name} (Zone {zone.zoonnumber})
              </option>
            ))}
          </select>

          {locationsError && (
            <p className="mt-2 text-sm text-red-600">
              Failed to load zones. Please retry.
            </p>
          )}

          {!locationsLoading &&
            !locationsError &&
            zones.length === 0 && (
              <p className="mt-2 text-sm text-amber-600">
                No zones were found. Please contact support.
              </p>
            )}
        </div>

        {/* Priority */}
        <div>
          <label
            htmlFor="complaint-priority"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Complaint Priority
          </label>

          <select
            id="complaint-priority"
            value={priority}
            onChange={(event) => {
              setPriority(event.target.value as Priority);
              clearMessages();
            }}
            disabled={isSubmitting}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
          >
            <option value="LOW">Low</option>
            <option value="NORMAL">Normal</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Complaint Location *
          </label>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    GPS Location
                  </p>

                  <p className="text-xs text-gray-500">
                    {latitude !== null && longitude !== null
                      ? `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
                      : "Your location has not been captured"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={getCurrentLocation}
                disabled={isGettingLocation || isSubmitting}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isGettingLocation ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Getting Location...
                  </>
                ) : (
                  <>
                    <MapPin size={15} />
                    {latitude !== null
                      ? "Update Location"
                      : "Get Location"}
                  </>
                )}
              </button>
            </div>

            {locationError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {locationError}
              </p>
            )}
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Complaint Image *
          </label>

          {!preview ? (
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 py-9 text-center transition hover:border-blue-400 hover:bg-blue-50">
              <div className="mb-3 rounded-full bg-blue-100 p-3 text-blue-600">
                <ImagePlus size={24} />
              </div>

              <span className="text-sm font-semibold text-gray-800">
                Upload complaint image
              </span>

              <span className="mt-1 text-xs text-gray-500">
                JPG, PNG or WEBP · Maximum 5MB
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={isSubmitting}
                className="hidden"
              />
            </label>
          ) : (
            <div className="relative overflow-hidden rounded-xl border border-gray-200">
              <img
                src={preview}
                alt="Complaint preview"
                className="h-64 w-full object-cover"
              />

              {!isSubmitting && (
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
                  aria-label="Remove image"
                >
                  <X size={18} />
                </button>
              )}

              <div className="bg-gray-50 px-4 py-3 text-sm text-gray-600">
                {file?.name}
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={
            isSubmitting ||
            locationsLoading ||
            locationsError ||
            zones.length === 0 ||
            isGettingLocation
          }
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting Complaint...
            </>
          ) : (
            <>
              <Send size={18} />
              Submit Complaint
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-500">
          By submitting, you confirm that the information provided is
          accurate.
        </p>
      </form>
    </div>
  );
}
