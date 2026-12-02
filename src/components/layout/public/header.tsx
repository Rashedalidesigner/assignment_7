
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { useGetMe, useLogout } from "@/hooks";
import { toast } from "@/components/ui/toast";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    refetch: refetchUser,
  } = useGetMe();

  const {
    mutate: logout,
    isPending: isLoggingOut,
  } = useLogout();

  // User data is the single source of truth
  const isLoggedIn = Boolean(user);

  // Recheck authentication whenever the route changes.
  // This helps after login redirects back from /login.
  useEffect(() => {
    if (pathname !== "/login" && pathname !== "/register") {
      refetchUser();
    }
  }, [pathname, refetchUser]);
  console.log(user, isLoading, isLoggedIn);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Complaints", href: "/complaints" },
    { name: "Track Complaint", href: "/track-complaint" },
    { name: "About", href: "/about" },
  ];

  const handleLogin = () => {
    setIsOpen(false);
    router.push("/login");
  };

  const handleRegister = () => {
    setIsOpen(false);
    router.push("/register");
  };

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: async () => {
        // Immediately clear authentication cache
        queryClient.removeQueries({ queryKey: ["user"] });

        // Clear any cached user query
        await queryClient.invalidateQueries({
          queryKey: ["user"],
        });

        setIsOpen(false);
        toast.add({
          title: "Logged out",
          description: "You have been successfully logged out.",
          type: "success",
        });

        router.replace("/");
        router.refresh();
      },
      onError: (error: any) => {
        toast.add({
          title: "Logout failed",
          description: error?.message || "Please try again.",
          type: "error",
        });
      },
    });
  };

  const AuthButtons = () => {
    if (isLoading) {
      return (
        <div className="h-9 w-20 animate-pulse rounded-md bg-gray-200" />
      );
    }

    if (isLoggedIn) {
      return (
        <Button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="rounded-lg border border-black bg-black px-5 text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95"
        >
          {isLoggingOut ? "Logging out..." : "Logout"}
        </Button>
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
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
            <Building2 size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-black">
            CityCare
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-black"
            >
              {link.name}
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
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-black transition-colors hover:bg-gray-100 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-gray-200 bg-white transition-all duration-300 ease-in-out md:hidden ${
          isOpen
            ? "max-h-[500px] opacity-100"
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
                className="rounded-lg px-3 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-black"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Actions */}
          <div className="flex flex-col gap-3 border-t border-gray-200 pt-4">
            <AuthButtons />

            {!isLoading && !isLoggedIn && (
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
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
