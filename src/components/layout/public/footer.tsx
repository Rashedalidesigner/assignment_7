"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Menu,
  X,
  ArrowRight,
  Home,
  Info,
  FileText,
  Search,
  BriefcaseBusiness,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Services", href: "/services", icon: BriefcaseBusiness },
  { name: "Complaints", href: "/complaints", icon: FileText },
  { name: "Track Complaint", href: "/track-complaint", icon: Search },
  { name: "About", href: "/about", icon: Info },
];

export default function Footer() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Building2 size={21} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              CityCare
            </h1>
            <p className="text-[10px] text-gray-400">
              City Complaint Management
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-gray-400 transition-colors duration-300 hover:text-white"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-300 transition-colors duration-300 hover:bg-white/10 hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="group flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition-all duration-300 hover:bg-gray-200"
          >
            Get Started
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition-all duration-300 hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`grid transition-all duration-300 ease-in-out md:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="border-t border-white/10 bg-black px-4 py-3">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-400 transition-all duration-200 hover:bg-white/5 hover:text-white"
                >
                  <Icon size={17} />
                  {link.name}
                </Link>
              );
            })}

            {/* Mobile Auth Buttons */}
            <div className="mt-3 flex gap-3 border-t border-white/10 pt-4">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-lg border border-white/10 py-2.5 text-center text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-lg bg-white py-2.5 text-center text-sm font-semibold text-black transition-colors hover:bg-gray-200"
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
