"use client";

import Link from "next/link";
import {
  Building2,
  Camera,
  Globe2,
  Link as LinkIcon,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Complaints", href: "/complaints" },
  { name: "Track Complaint", href: "/track-complaint" },
];

const serviceLinks = [
  { name: "Submit a Complaint", href: "/complaints" },
  { name: "Track Your Complaint", href: "/track-complaint" },
  { name: "Citizen Services", href: "/services" },
  { name: "Create Account", href: "/register" },
  { name: "Sign In", href: "/login" },
];

const socialLinks = [
  { icon: Globe2, href: "https://facebook.com", label: "Facebook" },
  { icon: Camera, href: "https://instagram.com", label: "Instagram" },
  { icon: LinkIcon, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-white/4 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-white/3 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <Building2 size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  CityCare
                </h2>
                <p className="text-[10px] tracking-wider text-gray-500">
                  CITY COMPLAINT MANAGEMENT
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              Making cities better through transparency, accountability,
              and citizen engagement. Your voice matters, and we're here
              to make it heard.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-semibold tracking-wider text-white">
              QUICK LINKS
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-gray-600 transition-colors group-hover:bg-white" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-sm font-semibold tracking-wider text-white">
              OUR SERVICES
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-gray-600 transition-colors group-hover:bg-white" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-semibold tracking-wider text-white">
              GET IN TOUCH
            </h3>

            <p className="mb-6 text-sm leading-6 text-gray-400">
              Have questions or need assistance? Our team is ready to help.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:support@citycare.com"
                className="group flex items-start gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-colors group-hover:bg-white group-hover:text-black">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email us</p>
                  <p className="mt-1 text-sm text-gray-300 transition-colors group-hover:text-white">
                    support@citycare.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+8801000000000"
                className="group flex items-start gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-colors group-hover:bg-white group-hover:text-black">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Call us</p>
                  <p className="mt-1 text-sm text-gray-300 transition-colors group-hover:text-white">
                    +880 1000-000000
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-400">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="mt-1 text-sm text-gray-300">
                    City Administration Office
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-center text-xs text-gray-500 sm:text-left">
            © {new Date().getFullYear()} CityCare. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-gray-500 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-gray-500 transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>

            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <ShieldCheck size={14} />
              Citizen First
            </div>

            <Link
              href="/"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-all hover:bg-white hover:text-black"
            >
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}