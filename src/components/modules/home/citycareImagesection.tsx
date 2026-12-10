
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
    <section className="relative overflow-hidden bg-white py-24 text-black">

      {/* Background decoration */}
      <motion.div
        animate={{ x: [0, 35, 0], y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gray-200/60 blur-[100px]"
      />

      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gray-300/40 blur-[100px]"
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
            className="mb-5 inline-flex rounded-full border border-gray-200 bg-gray-100 px-5 py-2 text-sm font-semibold text-gray-700"
          >
            Building a Better Tomorrow
          </motion.span>

          <motion.h2
            variants={item}
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Together, We Make
            <span className="block bg-linear-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent">
              Our City Better.
            </span>
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-6 text-base leading-8 text-gray-500 sm:text-lg"
          >
            Your voice matters. Report local problems, track progress,
            and help create a cleaner, safer and smarter community.
          </motion.p>

          <motion.div variants={item} className="mt-8">
            <Link
              href="/complaints"
              className="group inline-flex items-center gap-3 rounded-xl bg-black px-7 py-4 font-semibold text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800"
            >
              Report an Issue
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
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
                className="group rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:border-black hover:shadow-xl hover:shadow-black/5"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-black transition-all duration-300 group-hover:bg-black group-hover:text-white">
                  <Icon size={24} />
                </div>

                <h3 className="text-3xl font-extrabold tracking-tight text-black">
                  {stat.value}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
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
                className="group rounded-2xl border border-gray-200 bg-gray-50/70 p-8 transition-all duration-300 hover:border-black hover:bg-white hover:shadow-xl hover:shadow-black/5"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black shadow-sm ring-1 ring-gray-200 transition-all duration-300 group-hover:bg-black group-hover:text-white group-hover:ring-black">
                  <Icon size={28} />
                </div>

                <h3 className="mb-3 text-xl font-bold tracking-tight text-black">
                  {service.title}
                </h3>

                <p className="leading-7 text-gray-500">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-black transition-all group-hover:gap-4"
                >
                  Explore Services
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
