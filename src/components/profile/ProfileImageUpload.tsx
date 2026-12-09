
"use client";

import { useRef, useState } from "react";
import {
  Camera,
  Loader2,
  Upload,
  UserRound,
} from "lucide-react";
import { useUploadProfileImage } from "@/hooks/auth.hook";

interface ProfileImageUploadProps {
  imageurl?: string | null;
  name: string;
}

export default function ProfileImageUpload({
  imageurl,
  name,
}: ProfileImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const uploadMutation = useUploadProfileImage();

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Please select a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);

    uploadMutation.mutate(file, {
      onSuccess: () => {
        setPreview(null);
        URL.revokeObjectURL(previewUrl);
        alert("Profile image updated successfully!");
      },
      onError: (error: any) => {
        setPreview(null);
        URL.revokeObjectURL(previewUrl);
        alert(
          error?.data?.message || "Failed to upload profile image.",
        );
      },
    });

    event.target.value = "";
  };

  const displayedImage = preview || imageurl;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-lg">
          {displayedImage ? (
            <img
              src={displayedImage}
              alt={`${name}'s profile`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <UserRound className="h-16 w-16 text-gray-400" />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploadMutation.isPending}
          className="absolute bottom-1 right-1 rounded-full bg-blue-600 p-3 text-white shadow-md hover:bg-blue-700 disabled:opacity-50"
        >
          {uploadMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Camera className="h-4 w-4" />
          )}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploadMutation.isPending}
        className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
      >
        {uploadMutation.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Upload className="h-4 w-4" />
        )}

        {uploadMutation.isPending ? "Uploading..." : "Change Photo"}
      </button>

      <p className="text-xs text-gray-500">
        JPG, PNG or WEBP. Maximum 5MB.
      </p>
    </div>
  );
}
