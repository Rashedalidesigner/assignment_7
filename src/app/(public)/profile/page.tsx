
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShieldCheck,
  Camera,
  Edit3,
  Save,
  X,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Lock,
  Settings,
  ChevronRight,
  ArrowUpRight,
  MessageSquare,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { toast } from "@/components/ui/toast";
import {
  useGetMe,
  useUpdateUserProfile,
  useUploadProfileImage,
} from "@/hooks";
import { useMyComplaints } from "@/hooks/complaint.hook";

// ========================================
// TYPES
// ========================================

interface Citizen {
  id?: string;
  _id?: string;
  name?: string;
  email?: string;
  phone?: string | null;

  // Profile image fields returned by backend
  imageurl?: string;
  imageId?: string;
  profileImage?: string;
  profilePhoto?: string;
  image?: string;

  address?: string;
  role?: string;

  // Email verification fields
  isemailVerified?: boolean;
  isEmailVerified?: boolean;
  emailVerified?: boolean;

  isPhoneVerified?: boolean;
  phoneVerified?: boolean;

  createdAt?: string;
  [key: string]: any;
}

interface Complaint {
  id?: string;
  _id?: string;
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  createdAt?: string;
  citizenId?: string;
  citizen?: {
    id?: string;
    _id?: string;
  };
  userId?: string;
  user?: {
    id?: string;
    _id?: string;
  };
  category?: {
    name?: string;
  } | string;
  [key: string]: any;
}

// ========================================
// RESPONSE HELPERS
// ========================================

const getCitizen = (response: any): Citizen | null => {
  const result =
    response?.data?.user ??
    response?.data?.data?.user ??
    response?.data?.data ??
    response?.data ??
    response?.user ??
    response;

  return result && typeof result === "object" ? result : null;
};

const getComplaintList = (response: any): Complaint[] => {
  const result =
    response?.data?.data?.complaints ??
    response?.data?.complaints ??
    response?.data?.data ??
    response?.data ??
    response?.complaints ??
    response;

  return Array.isArray(result) ? result : [];
};

const getStatusStyle = (status?: string) => {
  switch (status?.toUpperCase().replaceAll(" ", "_")) {
    case "RESOLVED":
    case "COMPLETED":
      return "bg-green-50 text-green-700";

    case "IN_PROGRESS":
    case "ASSIGNED":
      return "bg-blue-50 text-blue-700";

    case "REJECTED":
    case "CANCELLED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-orange-50 text-orange-700";
  }
};

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "N/A";

  return parsed.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// ========================================
// MAIN COMPONENT
// ========================================

export default function CitizenProfilePage() {
  const {
    data: userResponse,
    isLoading: userLoading,
    isError: userIsError,
    error: userError,
    refetch: refetchUser,
  } = useGetMe();

  const {
    data: complaintsResponse,
    isLoading: complaintsLoading,
    isError: complaintsIsError,
    refetch: refetchComplaints,
  } = useMyComplaints();

  const updateProfile = useUpdateUserProfile();
  const uploadImage = useUploadProfileImage();

  const citizen = getCitizen(userResponse);

  const complaints = useMemo(
    () => getComplaintList(complaintsResponse),
    [complaintsResponse]
  );

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  // ========================================
  // SYNC PROFILE DATA
  // ========================================

  useEffect(() => {
    if (!citizen) return;

    setFormData({
      name: citizen.name || "",
      phone: citizen.phone || "",
    });
  }, [
    citizen?.id,
    citizen?._id,
    citizen?.name,
    citizen?.phone,
  ]);

  // ========================================
  // FILTER CITIZEN COMPLAINTS
  // ========================================

  const citizenComplaints = useMemo(() => {
    if (!citizen) return [];

    const citizenId = String(citizen.id ?? citizen._id ?? "");

    return complaints.filter((complaint) => {
      const ownerId =
        complaint.citizenId ??
        complaint.citizen?.id ??
        complaint.citizen?._id ??
        complaint.userId ??
        complaint.user?.id ??
        complaint.user?._id;

      return ownerId && String(ownerId) === citizenId;
    });
  }, [complaints, citizen]);

  // ========================================
  // STATISTICS
  // ========================================

  const statistics = useMemo(() => {
    const statuses = citizenComplaints.map((item) =>
      item.status?.toUpperCase().replaceAll(" ", "_")
    );

    return {
      total: citizenComplaints.length,

      resolved: statuses.filter(
        (status) =>
          status === "RESOLVED" || status === "COMPLETED"
      ).length,

      inProgress: statuses.filter(
        (status) =>
          status === "IN_PROGRESS" || status === "ASSIGNED"
      ).length,

      pending: statuses.filter(
        (status) =>
          status === "PENDING" ||
          status === "REQUESTED" ||
          status === "SUBMITTED"
      ).length,

      recent: [...citizenComplaints]
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
        )
        .slice(0, 5),
    };
  }, [citizenComplaints]);

  // ========================================
  // INPUT HANDLER
  // ========================================

  const handleChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ========================================
  // UPDATE PROFILE
  // ========================================

  const handleSaveProfile = async () => {
    if (!formData.name.trim()) {
      toast.add({
        title: "Validation Error",
        description: "Name is required.",
        type: "error",
      });
      return;
    }

    if (!formData.phone.trim()) {
      toast.add({
        title: "Validation Error",
        description: "Phone number is required.",
        type: "error",
      });
      return;
    }

    try {
      await updateProfile.mutateAsync({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
      });

      await refetchUser();

      setIsEditing(false);

      toast.add({
        title: "Profile Updated",
        description: "Your profile information was updated successfully.",
        type: "success",
      });
    } catch (error: any) {
      toast.add({
        title: "Update Failed",
        description:
          error?.message || "Failed to update your profile.",
        type: "error",
      });
    }
  };

  // ========================================
  // CANCEL EDIT
  // ========================================

  const handleCancel = () => {
    setFormData({
      name: citizen?.name || "",
      phone: citizen?.phone || "",
    });

    setIsEditing(false);
  };

  // ========================================
  // UPLOAD PROFILE IMAGE
  // ========================================

  const handleImageUpload = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Invalid File",
        description: "Please select a valid image file.",
        type: "error",
      });

      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.add({
        title: "File Too Large",
        description: "Image size must be less than 5MB.",
        type: "error",
      });

      event.target.value = "";
      return;
    }

    try {
      await uploadImage.mutateAsync(file);

      await refetchUser();

      toast.add({
        title: "Profile Image Updated",
        description: "Your profile image was uploaded successfully.",
        type: "success",
      });
    } catch (error: any) {
      toast.add({
        title: "Upload Failed",
        description:
          error?.message || "Profile image upload failed.",
        type: "error",
      });
    } finally {
      event.target.value = "";
    }
  };

  // ========================================
  // LOADING
  // ========================================

  if (userLoading || complaintsLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F8F9FB]">
        <div className="text-center">
          <Loader2 className="mx-auto h-9 w-9 animate-spin text-gray-800" />

          <p className="mt-4 text-sm text-gray-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (userIsError || !citizen) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F8F9FB] px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500" />

          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Unable to Load Profile
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {userError instanceof Error
              ? userError.message
              : "Please check your login session and try again."}
          </p>

          <button
            onClick={() => refetchUser()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ========================================
  // PROFILE VALUES
  // ========================================

  // Backend returns imageurl, not profileImage.
  const profileImage =
    citizen.imageurl ||
    citizen.profileImage ||
    citizen.profilePhoto ||
    citizen.image ||
    "";

  const citizenName = citizen.name || "Citizen";

  const initials = citizenName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Backend response uses isemailVerified.
  const emailVerified =
    citizen.isemailVerified ??
    citizen.isEmailVerified ??
    citizen.emailVerified ??
    false;

  const phoneVerified =
    citizen.isPhoneVerified ??
    citizen.phoneVerified ??
    false;

  const stats = [
    {
      label: "Total Complaints",
      value: statistics.total,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Resolved",
      value: statistics.resolved,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "In Progress",
      value: statistics.inProgress,
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Pending",
      value: statistics.pending,
      icon: AlertCircle,
      color: "bg-red-50 text-red-600",
    },
  ];

  // ========================================
  // UI
  // ========================================

  return (
    <div className="min-h-screen bg-[#F8F9FB] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm text-gray-500">
              Dashboard / Citizen Profile
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information and complaint activities.
            </p>
          </div>

          <Link
            href="/complaints"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <FileText size={17} />
            Submit Complaint
          </Link>
        </div>

        {/* PROFILE HERO */}

        <div className="mb-7 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="h-32 bg-linear-to-r from-gray-950 via-gray-800 to-gray-600 sm:h-40" />

          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-gray-200 text-3xl font-bold text-gray-700 shadow-sm sm:h-28 sm:w-28">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt={citizenName}
                      className="h-full w-full rounded-xl object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    initials
                  )}

                  <label className="absolute -bottom-2 -right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-black text-white hover:bg-gray-700">
                    {uploadImage.isPending ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Camera size={15} />
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={uploadImage.isPending}
                    />
                  </label>
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-gray-900">
                    {citizenName}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Citizen ID: {citizen.id || citizen._id || "N/A"}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        emailVerified
                          ? "bg-green-50 text-green-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      <ShieldCheck size={13} />
                      {emailVerified
                        ? "Email Verified"
                        : "Email Not Verified"}
                    </span>

                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                      {citizen.role || "CITIZEN"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                disabled={isEditing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              >
                <Edit3 size={16} />
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* STATISTICS */}

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight size={18} className="text-gray-300" />
                </div>

                <h3 className="mt-5 text-3xl font-bold text-gray-900">
                  {stat.value}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* MAIN CONTENT */}

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-3">

          {/* LEFT SIDE */}

          <div className="space-y-7 lg:col-span-2">

            {/* PERSONAL INFORMATION */}

            <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Personal Information
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Your personal account details.
                  </p>
                </div>

                <User size={21} className="text-gray-400" />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* NAME */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={(e) =>
                        handleChange("name", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none focus:border-black focus:bg-white disabled:opacity-80"
                    />
                  </div>
                </div>

                {/* EMAIL */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      disabled
                      value={citizen.email || ""}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 opacity-80"
                    />
                  </div>
                </div>

                {/* PHONE */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="tel"
                      disabled={!isEditing}
                      value={formData.phone}
                      onChange={(e) =>
                        handleChange("phone", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 outline-none focus:border-black focus:bg-white disabled:opacity-80"
                    />
                  </div>
                </div>

                {/* ADDRESS */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Address
                  </label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      disabled
                      value={citizen.address || "Not provided"}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-800 opacity-80"
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                  <button
                    onClick={handleCancel}
                    disabled={updateProfile.isPending}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    <X size={16} />
                    Cancel
                  </button>

                  <button
                    onClick={handleSaveProfile}
                    disabled={updateProfile.isPending}
                    className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-60"
                  >
                    {updateProfile.isPending ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Save size={16} />
                    )}

                    {updateProfile.isPending
                      ? "Saving..."
                      : "Save Changes"}
                  </button>
                </div>
              )}
            </section>

            {/* RECENT COMPLAINTS */}

            <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Recent Complaints
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Your latest complaint activities.
                  </p>
                </div>

                <Link
                  href="/my-complaints"
                  className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-black"
                >
                  View All <ChevronRight size={16} />
                </Link>
              </div>

              {complaintsIsError ? (
                <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  Unable to load complaint history.

                  <button
                    onClick={() => refetchComplaints()}
                    className="ml-2 font-semibold underline"
                  >
                    Retry
                  </button>
                </div>
              ) : statistics.recent.length === 0 ? (
                <div className="rounded-xl bg-gray-50 px-4 py-10 text-center">
                  <FileText className="mx-auto h-9 w-9 text-gray-300" />

                  <h4 className="mt-3 font-semibold text-gray-800">
                    No complaints found
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    Your submitted complaints will appear here.
                  </p>

                  <Link
                    href="/complaints"
                    className="mt-4 inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
                  >
                    Submit Complaint
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {statistics.recent.map((complaint) => (
                    <div
                      key={complaint.id || complaint._id}
                      className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-gray-300 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                          <FileText size={19} />
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-gray-900">
                            {complaint.title || "Untitled Complaint"}
                          </h4>

                          <p className="mt-1 text-xs text-gray-500">
                            {typeof complaint.category === "object"
                              ? complaint.category?.name || "General"
                              : complaint.category || "General"}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {formatDate(complaint.createdAt)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                          complaint.status
                        )}`}
                      >
                        {(complaint.status || "PENDING").replaceAll(
                          "_",
                          " "
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT SIDE */}

          <div className="space-y-7">

            {/* ACCOUNT INFORMATION */}

            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-base font-bold text-gray-900">
                Account Information
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                    <CalendarDays size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Member Since
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {formatDate(citizen.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-green-50 p-2 text-green-600">
                    <Mail size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Email Status
                    </p>

                    <p
                      className={`mt-1 text-sm font-semibold ${
                        emailVerified
                          ? "text-green-700"
                          : "text-orange-600"
                      }`}
                    >
                      {emailVerified ? "Verified" : "Not Verified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-green-50 p-2 text-green-600">
                    <Phone size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Phone Status
                    </p>

                    <p
                      className={`mt-1 text-sm font-semibold ${
                        phoneVerified
                          ? "text-green-700"
                          : "text-orange-600"
                      }`}
                    >
                      {phoneVerified ? "Verified" : "Not Verified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Account Role
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {citizen.role || "CITIZEN"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ACCOUNT SETTINGS */}

            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-base font-bold text-gray-900">
                Account Settings
              </h3>

              <div className="mt-5 space-y-2">
                <Link
                  href="/profile/change-password"
                  className="flex items-center justify-between rounded-xl p-3 transition hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <Lock size={18} className="text-gray-500" />

                    <span className="text-sm font-medium text-gray-700">
                      Change Password
                    </span>
                  </div>

                  <ChevronRight size={17} className="text-gray-400" />
                </Link>

                <Link
                  href="/profile/settings"
                  className="flex items-center justify-between rounded-xl p-3 transition hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <Settings size={18} className="text-gray-500" />

                    <span className="text-sm font-medium text-gray-700">
                      Preferences
                    </span>
                  </div>

                  <ChevronRight size={17} className="text-gray-400" />
                </Link>

                <Link
                  href="/my-complaints"
                  className="flex items-center justify-between rounded-xl p-3 transition hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare size={18} className="text-gray-500" />

                    <span className="text-sm font-medium text-gray-700">
                      My Complaints
                    </span>
                  </div>

                  <ChevronRight size={17} className="text-gray-400" />
                </Link>
              </div>
            </section>

            {/* SUPPORT */}

            <section className="rounded-2xl bg-black p-6 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <MessageSquare size={21} />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                Need Assistance?
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Have questions about your account or complaints?
                Our team is ready to help.
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-gray-300"
              >
                Contact Support
                <ArrowUpRight size={16} />
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
