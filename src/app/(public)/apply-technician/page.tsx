
"use client";

import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Mail,
  Phone,
  User,
  MapPin,
  Loader2,
  CheckCircle2,
  Wrench,
  Clock,
  MapPinned,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

import { toast } from "@/components/ui/toast";
import { technicianApplicationSchema } from "@/validation/technician/technician";
import { useTechnicianApplication } from "@/hooks/technician.hook";
import { useLocations } from "@/hooks/location.hook";
import { getErrorMessage } from "@/util/showError"; 

const specializationOptions = [
  "Electrical",
  "Plumbing",
  "Road Maintenance",
  "Water Supply",
  "Waste Management",
  "Street Lighting",
  "Drainage",
  "Building Maintenance",
  "Mechanical Maintenance",
  "Other",
];

type FormValues = {
  name: string;
  email: string;
  phone: string;
  address: string;
  zoneId: string;
  experienceYears: number;
  specialization: string[];
  otherSpecialization: string;
};

type Location = {
  id: string;
  name: string;
  zoonnumber: number;
};

export default function ApplyTechnicianPage() {
  const router = useRouter();

  const { mutateAsync, isPending } = useTechnicianApplication();

  // Locations query
  const {
    data: locationResponse,
    isLoading: locationsLoading,
    isError: locationsError,
    error: locationsQueryError,
    refetch: refetchLocations,
    isFetching: locationsFetching,
  } = useLocations();

  // Extract locations
  const locations: Location[] = Array.isArray(locationResponse?.data)
    ? locationResponse.data
    : Array.isArray(locationResponse)
      ? locationResponse
      : [];

  // Form
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      zoneId: "",
      experienceYears: 0,
      specialization: [],
      otherSpecialization: "",
    } as FormValues,

    validators: {
      onSubmit: ({ value }) => {
        const specialization = value.specialization.filter(
          (item) => item !== "Other"
        );

        // Validate Other specialization
        if (value.specialization.includes("Other")) {
          if (!value.otherSpecialization.trim()) {
            return {
              fields: {
                otherSpecialization: {
                  message: "Please enter your specialization.",
                },
              },
            };
          }

          specialization.push(value.otherSpecialization.trim());
        }

        const result = technicianApplicationSchema.safeParse({
          ...value,
          specialization,
        });

        if (!result.success) {
          return result.error;
        }

        return undefined;
      },
    },

    onSubmit: async ({ value }) => {
      try {
        // Prepare specialization
        const specialization = value.specialization.filter(
          (item) => item !== "Other"
        );

        if (value.specialization.includes("Other")) {
          specialization.push(value.otherSpecialization.trim());
        }

        // Prepare API payload
        const payload = {
          name: value.name.trim(),
          email: value.email.trim(),
          phone: value.phone.trim(),
          address: value.address.trim(),
          zoneId: value.zoneId,
          experienceYears: Number(value.experienceYears),
          specialization,
        };

        // API request
        const response = await mutateAsync(
          payload as unknown as Parameters<typeof mutateAsync>[0]
        );

        // Success notification
        toast.add({
          title: "Application Submitted!",
          description:
            response?.message ||
            response?.data?.message ||
            "Your technician application has been submitted successfully.",
          type: "success",
        });

        // Redirect after successful submission
        router.push("/");
      } catch (error: unknown) {
        // Centralized error handling
        toast.add({
          title: "Application Failed!",
          description: getErrorMessage(
            error,
            "Unable to submit your application. Please try again."
          ),
          type: "error",
        });

        console.error("Technician Application Error:", error);
      }
    },
  });

  // Input styles
  const inputClass =
    "w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100";

  const labelClass =
    "mb-1.5 block text-xs font-semibold text-gray-600";

  // Field error component
  const FieldErrors = ({
    errors,
  }: {
    errors: unknown[];
  }) => {
    if (!errors.length) return null;

    const error = errors[0];

    const message =
      typeof error === "object" &&
      error !== null &&
      "message" in error
        ? String(error.message)
        : String(error);

    return (
      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-red-100">
          !
        </span>
        {message}
      </p>
    );
  };

  // Form submit handler
  const handleFormSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (isPending) return;

    try {
      await form.handleSubmit();
    } catch (error) {
      toast.add({
        title: "Validation Error!",
        description: getErrorMessage(error),
        type: "error",
      });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-xl">

        {/* Back */}
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 transition hover:text-black"
        >
          <ArrowLeft size={15} />
          Back to home
        </Link>

        {/* Main Card */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* Header */}
          <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-black">
              <Wrench size={21} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Technician Application
              </h1>

              <p className="text-xs text-gray-500">
                Apply to become a CityCare technician.
              </p>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleFormSubmit}
            className="space-y-5 p-5"
          >

            {/* Personal Information */}
            <section>
              <div className="mb-3">
                <h2 className="text-sm font-bold text-gray-800">
                  Personal Information
                </h2>

                <p className="mt-0.5 text-xs text-gray-400">
                  Provide your basic contact information.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                {/* Name */}
                <form.Field name="name">
                  {(field) => (
                    <div>
                      <label className={labelClass}>
                        Full Name
                      </label>

                      <div className="relative">
                        <User
                          className="absolute left-3 top-3 text-gray-400"
                          size={15}
                        />

                        <input
                          type="text"
                          autoComplete="name"
                          className={`${inputClass} pl-9`}
                          placeholder="Your full name"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(e.target.value)
                          }
                        />
                      </div>

                      <FieldErrors errors={field.state.meta.errors} />
                    </div>
                  )}
                </form.Field>

                {/* Email */}
                <form.Field name="email">
                  {(field) => (
                    <div>
                      <label className={labelClass}>
                        Email Address
                      </label>

                      <div className="relative">
                        <Mail
                          className="absolute left-3 top-3 text-gray-400"
                          size={15}
                        />

                        <input
                          type="email"
                          autoComplete="email"
                          className={`${inputClass} pl-9`}
                          placeholder="your@email.com"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(e.target.value)
                          }
                        />
                      </div>

                      <FieldErrors errors={field.state.meta.errors} />
                    </div>
                  )}
                </form.Field>

                {/* Phone */}
                <form.Field name="phone">
                  {(field) => (
                    <div>
                      <label className={labelClass}>
                        Phone Number
                      </label>

                      <div className="relative">
                        <Phone
                          className="absolute left-3 top-3 text-gray-400"
                          size={15}
                        />

                        <input
                          type="tel"
                          autoComplete="tel"
                          className={`${inputClass} pl-9`}
                          placeholder="01XXXXXXXXX"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(e.target.value)
                          }
                        />
                      </div>

                      <FieldErrors errors={field.state.meta.errors} />
                    </div>
                  )}
                </form.Field>

                {/* Experience */}
                <form.Field name="experienceYears">
                  {(field) => (
                    <div>
                      <label className={labelClass}>
                        Experience (Years)
                      </label>

                      <div className="relative">
                        <BriefcaseBusiness
                          className="absolute left-3 top-3 text-gray-400"
                          size={15}
                        />

                        <input
                          type="number"
                          min="0"
                          max="60"
                          className={`${inputClass} pl-9`}
                          placeholder="0"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(
                              e.target.value === ""
                                ? 0
                                : Number(e.target.value)
                            )
                          }
                        />
                      </div>

                      <FieldErrors errors={field.state.meta.errors} />
                    </div>
                  )}
                </form.Field>
              </div>

              {/* Address */}
              <form.Field name="address">
                {(field) => (
                  <div className="mt-3">
                    <label className={labelClass}>
                      Full Address
                    </label>

                    <div className="relative">
                      <MapPin
                        className="absolute left-3 top-3 text-gray-400"
                        size={15}
                      />

                      <textarea
                        rows={2}
                        className={`${inputClass} resize-none pl-9`}
                        placeholder="Area, city, street address..."
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) =>
                          field.handleChange(e.target.value)
                        }
                      />
                    </div>

                    <FieldErrors errors={field.state.meta.errors} />
                  </div>
                )}
              </form.Field>
            </section>

            <div className="border-t border-gray-100" />

            {/* Zone Selection */}
            <section>
              <div className="mb-3">
                <h2 className="text-sm font-bold text-gray-800">
                  Service Location
                </h2>

                <p className="mt-0.5 text-xs text-gray-400">
                  Select the zone where you can provide services.
                </p>
              </div>

              <form.Field name="zoneId">
                {(field) => (
                  <div>
                    <label className={labelClass}>
                      Select Your Zone
                    </label>

                    <div className="relative">
                      <MapPinned
                        className="absolute left-3 top-3 text-gray-400"
                        size={16}
                      />

                      <select
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) =>
                          field.handleChange(e.target.value)
                        }
                        disabled={locationsLoading || locationsError}
                        className={`${inputClass} appearance-none pl-9`}
                      >
                        <option value="">
                          {locationsLoading
                            ? "Loading zones..."
                            : locationsError
                              ? "Unable to load zones"
                              : "Select your service zone"}
                        </option>

                        {locations.map((location) => (
                          <option
                            key={location.id}
                            value={location.id}
                          >
                            {location.name} - Zone {location.zoonnumber}
                          </option>
                        ))}
                      </select>
                    </div>

                    <FieldErrors errors={field.state.meta.errors} />

                    {/* Location API Error */}
                    {locationsError && (
                      <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-red-100 bg-red-50 p-3">
                        <div className="flex items-start gap-2 text-xs text-red-600">
                          <MapPinned size={16} className="mt-0.5 shrink-0" />

                          <span>
                            {getErrorMessage(
                              locationsQueryError,
                              "Unable to load service zones."
                            )}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={locationsFetching}
                          onClick={() => refetchLocations()}
                          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-red-700 hover:text-red-900 disabled:opacity-50"
                        >
                          <RefreshCw
                            size={13}
                            className={
                              locationsFetching ? "animate-spin" : ""
                            }
                          />
                          Retry
                        </button>
                      </div>
                    )}

                    {/* Empty Locations */}
                    {!locationsLoading &&
                      !locationsError &&
                      locations.length === 0 && (
                        <p className="mt-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                          No service zones are currently available. Please try again later.
                        </p>
                      )}
                  </div>
                )}
              </form.Field>
            </section>

            <div className="border-t border-gray-100" />

            {/* Specialization */}
            <form.Field name="specialization">
              {(field) => (
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-gray-800">
                        Professional Specialization
                      </h2>

                      <p className="mt-0.5 text-xs text-gray-400">
                        Select your professional skills.
                      </p>
                    </div>

                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">
                      {field.state.value.length} selected
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {specializationOptions.map((option) => {
                      const checked =
                        field.state.value.includes(option);

                      return (
                        <label
                          key={option}
                          className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2.5 text-xs transition ${
                            checked
                              ? "border-black bg-gray-100 text-black"
                              : "border-gray-200 text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              const updated = e.target.checked
                                ? [...field.state.value, option]
                                : field.state.value.filter(
                                    (v) => v !== option
                                  );

                              field.handleChange(updated);
                            }}
                            className="h-3.5 w-3.5 rounded border-gray-300 text-black focus:ring-gray-500"
                          />

                          {option}
                        </label>
                      );
                    })}
                  </div>

                  {/* Other Specialization */}
                  {field.state.value.includes("Other") && (
                    <form.Field name="otherSpecialization">
                      {(otherField) => (
                        <div className="mt-3">
                          <label className={labelClass}>
                            Your Specialization
                          </label>

                          <input
                            type="text"
                            className={inputClass}
                            placeholder="e.g. Solar Panel Maintenance"
                            value={otherField.state.value}
                            onBlur={otherField.handleBlur}
                            onChange={(e) =>
                              otherField.handleChange(e.target.value)
                            }
                          />

                          <FieldErrors errors={otherField.state.meta.errors} />
                        </div>
                      )}
                    </form.Field>
                  )}
                </section>
              )}
            </form.Field>

            <div className="border-t border-gray-100" />

            {/* Submit */}
            <section>
              <button
                type="submit"
                disabled={
                  isPending ||
                  locationsLoading ||
                  locationsError ||
                  locations.length === 0
                }
                className="flex w-full items-center justify-center gap-2 rounded-md bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={17} />
                    Submit Application
                  </>
                )}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-gray-400">
                <Clock size={13} />
                Your application will be reviewed by our administration team.
              </p>
            </section>

          </form>
        </div>
      </div>
    </main>
  );
}
