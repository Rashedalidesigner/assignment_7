
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  MapPin,
  CheckCircle2,
  Building2,
  Recycle,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "2,500+", label: "Complaints Resolved", icon: CheckCircle2 },
  { value: "1,200+", label: "Active Citizens", icon: Users },
  { value: "25+", label: "Service Categories", icon: Building2 },
  { value: "95%", label: "Resolution Rate", icon: ShieldCheck },
];

const services = [
  {
    icon: Recycle,
    title: "Clean Environment",
    description: "Report waste management and environmental issues.",
  },
  {
    icon: Lightbulb,
    title: "Better Infrastructure",
    description: "Help improve roads, street lights and public facilities.",
  },
  {
    icon: MapPin,
    title: "Local Community",
    description: "Connect citizens with the right city departments.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function CityImpactSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      {/* Background decoration */}
      <motion.div
        animate={{ x: [0, 35, 0], y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]"
      />

      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <motion.span
            variants={item}
            className="mb-5 inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-300"
          >
            Building a Better Tomorrow
          </motion.span>

          <motion.h2
            variants={item}
            className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
          >
            Together, We Make
            <span className="block bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our City Better.
            </span>
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-6 text-base leading-8 text-slate-400 sm:text-lg"
          >
            Your voice matters. Report local problems, track progress,
            and help create a cleaner, safer and smarter community.
          </motion.p>

          <motion.div variants={item} className="mt-8">
            <Link
              href="/complaints"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Report an Issue
              <ArrowRight size={19} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
          className="mb-20 grid grid-cols-2 gap-5 lg:grid-cols-4"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-white/4 p-6 text-center backdrop-blur-lg"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Icon size={24} />
                </div>

                <h3 className="text-3xl font-extrabold text-white">
                  {stat.value}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Service cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="grid gap-6 md:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={item}
                whileHover={{ y: -10 }}
                className="group rounded-2xl border border-white/10 bg-slate-900/80 p-8 transition hover:border-blue-500/50 hover:bg-slate-900"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mb-3 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="leading-7 text-slate-400">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition group-hover:gap-4"
                >
                  Explore Services <ArrowRight size={16} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
