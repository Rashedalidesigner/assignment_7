
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Menu,
  X,
  ArrowRight,
  UserRound,
  Settings,
  UserCircle,
  LogOut,
  Loader2,
} from "lucide-react";

import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { useGetMe, useLogout } from "@/hooks";
import { toast } from "@/components/ui/toast";

interface ProfileAvatarProps {
  imageUrl?: string;
  size?: number;
}

function ProfileAvatar({
  imageUrl,
  size = 40,
}: ProfileAvatarProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl]);

  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-gray-100 text-gray-600"
      style={{ width: size, height: size }}
    >
      {imageUrl && !imageError ? (
        <img
          src={imageUrl}
          alt="Profile"
          className="h-full w-full rounded-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <UserRound size={size * 0.55} />
      )}
    </div>
  );
}

function extractUser(response: any) {
  if (!response) return null;

  const candidates = [
    response?.data?.data?.user,
    response?.data?.user,
    response?.data?.data,
    response?.data,
    response?.user,
    response,
  ];

  return (
    candidates.find(
      (item) =>
        item &&
        typeof item === "object" &&
        (item.id || item.email)
    ) ?? null
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();

  const {
    data: userResponse,
    isLoading,
    isError,
  } = useGetMe();

  const {
    mutate: logout,
    isPending: isLoggingOut,
  } = useLogout();

  const user = isError ? null : extractUser(userResponse);

  const profileImage =
    user?.imageurl ||
    user?.profileImage ||
    user?.profilePhoto ||
    user?.image ||
    "";

  const isLoggedIn = Boolean(user?.id || user?.email);

  // Close menus when route changes
  useEffect(() => {
    setIsOpen(false);
    setProfileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Complaints", href: "/complaints" },
    { name: "Careers", href: "/careers" },
    { name: "About", href: "/about" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleLogin = () => {
    setIsOpen(false);
    router.push("/login");
  };

  const handleRegister = () => {
    setIsOpen(false);
    router.push("/register");
  };

  // Logout handler
  const handleLogout = () => {
    if (isLoggingOut) return;

    logout(undefined, {
      onSuccess: async () => {
        // Cancel ongoing user requests
        await queryClient.cancelQueries({
          queryKey: ["user"],
        });

        // Clear user cache
        queryClient.setQueryData(["user"], null);

        // Close menus
        setIsOpen(false);
        setProfileMenuOpen(false);

        // Remove other authenticated cached data if needed
        await queryClient.invalidateQueries({
          predicate: (query) =>
            query.queryKey[0] !== "user",
        });

        toast.add({
          title: "Logged out",
          description: "You have been successfully logged out.",
          type: "success",
        });

        router.replace("/");
        router.refresh();
      },

      onError: (error: any) => {
        console.error("Logout failed:", error);

        toast.add({
          title: "Logout failed",
          description:
            error?.data?.message ||
            error?.message ||
            "Please try again.",
          type: "error",
        });
      },
    });
  };

  const AuthButtons = () => {
    if (isLoading) {
      return (
        <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />
      );
    }

    if (isLoggedIn) {
      return (
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setProfileMenuOpen((prev) => !prev)
            }
            className="rounded-full transition hover:ring-2 hover:ring-lime-400 hover:ring-offset-2"
            aria-label="Open profile menu"
            aria-expanded={profileMenuOpen}
          >
            <ProfileAvatar
              imageUrl={profileImage}
              size={42}
            />
          </button>

          {profileMenuOpen && (
            <div className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl">
              <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
                <ProfileAvatar
                  imageUrl={profileImage}
                  size={38}
                />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {user?.name || "Citizen"}
                  </p>

                  <p className="truncate text-xs text-gray-500">
                    {user?.email || ""}
                  </p>
                </div>
              </div>

              <Link
                href="/profile"
                onClick={() => setProfileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
              >
                <UserCircle size={18} />
                Profile
              </Link>

              <Link
                href="/settings"
                onClick={() => setProfileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
              >
                <Settings size={18} />
                Settings
              </Link>

              <div className="my-1 border-t border-gray-100" />

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoggingOut ? (
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                ) : (
                  <LogOut size={18} />
                )}

                {isLoggingOut
                  ? "Logging out..."
                  : "Logout"}
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <Button
        onClick={handleLogin}
        className="rounded-lg border border-black bg-black px-5 text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95"
      >
        Login
      </Button>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
            <Building2 size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-black">
            CityCare
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-black"
                  : "text-gray-500 hover:text-black"
              }`}
            >
              {link.name}

              {isActive(link.href) && (
                <span className="mt-1 block h-0.5 rounded-full bg-black" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <AuthButtons />

          {!isLoading && !isLoggedIn && (
            <Button
              onClick={handleRegister}
              className="group rounded-lg border border-black bg-white px-5 text-black transition-all duration-300 hover:bg-black hover:text-white hover:shadow-lg active:scale-95"
            >
              Get Started

              <ArrowRight
                size={16}
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-black transition-colors hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-gray-200 bg-white transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "max-h-175 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="space-y-4 px-4 py-5 sm:px-6">
          {/* Mobile Links */}
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-gray-100 text-black"
                    : "text-gray-700 hover:bg-gray-100 hover:text-black"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Actions */}
          <div className="flex flex-col gap-3 border-t border-gray-200 pt-4">
            {isLoading ? (
              <div className="h-10 animate-pulse rounded-lg bg-gray-100" />
            ) : isLoggedIn ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <ProfileAvatar
                    imageUrl={profileImage}
                    size={38}
                  />

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">
                      {user?.name || "My Profile"}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {user?.email || ""}
                    </p>
                  </div>
                </Link>

                <Link
                  href="/settings"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <Settings size={19} />
                  Settings
                </Link>

                <Button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="w-full rounded-lg bg-black text-white hover:bg-gray-800"
                >
                  {isLoggingOut ? (
                    <Loader2
                      size={17}
                      className="mr-2 animate-spin"
                    />
                  ) : (
                    <LogOut
                      size={17}
                      className="mr-2"
                    />
                  )}

                  {isLoggingOut
                    ? "Logging out..."
                    : "Logout"}
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={handleLogin}
                  className="w-full rounded-lg bg-black text-white hover:bg-gray-800"
                >
                  Login
                </Button>

                <Button
                  onClick={handleRegister}
                  className="group w-full rounded-lg border border-black bg-white text-black transition-all duration-300 hover:bg-black hover:text-white"
                >
                  Get Started

                  <ArrowRight
                    size={16}
                    className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
