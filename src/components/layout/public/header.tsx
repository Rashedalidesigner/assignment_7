
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { useGetMe, useLogout } from "@/hooks";
import { toast } from "@/components/ui/toast";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Complaints", href: "/complaints" },
  { name: "Track Complaint", href: "/track-complaint" },
  { name: "About", href: "/about" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
    const {data, isLoading} = useGetMe();
    const {mutate:logout}= useLogout();
const handleLogout = ()=>{
  logout(undefined,{
    onSuccess:()=>{
      toast.add({
        title: "Logout Successfully",
        description: "You have been logged out",
        type:"success"
      });
    },
    onError:(error)=>{
      toast.add({
        title: "Logout Failed",
        description:error.message|| "Something went wrong. plase try again",
        type:"error"
      });
    }
  });
};
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white text-gray-900">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-white">
            <Building2 size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-black">
              CityCare
            </h1>
            <p className="text-[11px] font-medium tracking-wider text-gray-500">
              SMART CITY SERVICES
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-gray-600 transition-colors hover:text-black"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-black transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {isLoading && (
            <div className="h-10 w-20 animate-pulse rounded-lg bg-gray-200" />
          )}
          {!isLoading && !data && (
            <Link
              href="/login"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:text-black"
            >
              Login
            </Link>
          )}
          {!isLoading && data && (
            <button
              onClick={handleLogout}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:text-black"
            >
              Logout
            </button>
          )}

          <Link
            href="/register"
            className="group flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Get Started
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-black transition hover:bg-gray-100 lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-hidden border-t border-gray-200 bg-white transition-all duration-300 lg:hidden ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-gray-100 py-3.5 text-sm font-medium text-gray-700 transition hover:text-black"
              >
                {link.name}
              </Link>
            ))}

            <div className="flex flex-col gap-3 pt-5">
              {!isLoading && !data && <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-gray-200 px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-gray-50"
              >
                Login
              </Link>}
              {!isLoading && data && <Link
                href="/login"
                onClick={() => {setIsOpen(false);handleLogout()}}
                className="rounded-lg border border-gray-200 px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-gray-50"
              >
                Logout
              </Link>}

              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}