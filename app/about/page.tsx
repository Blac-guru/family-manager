"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative overflow-hidden text-white">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
            alt="Family legacy"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B2B]/90 via-[#15263A]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B2B]/50 via-transparent to-[#0B1B2B]" />
        </div>

        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5C58A]"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Our Legacy
          </motion.p>
          <motion.h1
            className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            Stewarding the stories that keep generations connected.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.05, ease: "easeOut" }}
          >
            We preserve lineage, strengthen bonds, and build a shared home for
            every branch of the family.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <Link
              href="/login"
              className="rounded-full bg-[#F5C58A] px-6 py-3 text-sm font-semibold text-[#0B1B2B] shadow-lg shadow-[#F5C58A]/30 transition-transform hover:scale-[1.02]"
            >
              Enter Member Portal
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Family Tree
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-10 top-10 h-64 w-64 rounded-full bg-[#F5C58A]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#223549]/20 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2">
          {[
            {
              label: "Mission",
              title: "Empower every generation to stay connected.",
              copy: "We organize and preserve our family history while helping members contribute, collaborate, and grow together across generations.",
            },
            {
              label: "Vision",
              title: "A unified family community with shared memory.",
              copy: "Accurate records, meaningful milestones, and a resilient support system for every branch of the family.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-[#F2E8DD]/85 px-8 py-10 text-[#0B1B2B] shadow-2xl backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.8,
                delay: 0.05 * index,
                ease: "easeOut",
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8B5A2B]">
                {item.label}
              </p>
              <h2 className="mt-4 text-3xl font-semibold">{item.title}</h2>
              <p className="mt-4 text-base text-[#3C4A59]">{item.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Origin Story */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <motion.div
            className="relative h-[420px] overflow-hidden rounded-[28px]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <img
              src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
              alt="Family origin"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/60 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8B5A2B]">
              Our Story
            </p>
            <h2 className="text-3xl font-semibold text-foreground">
              A living network of people, memories, and shared responsibility.
            </h2>
            <p className="text-foreground/75 text-lg leading-relaxed">
              Our family system began as a way to safeguard lineage and keep
              every branch aligned—no matter the distance between us.
            </p>
            <p className="text-foreground/75 text-lg leading-relaxed">
              What started as a simple record evolved into a shared archive of
              milestones, contributions, and support.
            </p>
            <p className="text-foreground/60">
              Every member strengthens the family by updating records,
              preserving memories, and showing up for one another.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl font-semibold text-foreground">Our Values</h2>
          <p className="mt-3 text-foreground/60">
            The principles that keep our family aligned and thriving.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Stewardship",
              desc: "We protect our family records and guide the next generation with care.",
            },
            {
              title: "Unity",
              desc: "We stay connected across branches and support each other in meaningful ways.",
            },
            {
              title: "Legacy",
              desc: "We preserve our history and ensure it is passed on with accuracy and pride.",
            },
          ].map((value, index) => (
            <motion.div
              key={value.title}
              className="rounded-3xl border border-white/10 bg-white/80 p-8 shadow-xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: 0.06 * index,
                ease: "easeOut",
              }}
            >
              <h3 className="text-2xl font-semibold text-[#0B1B2B] mb-3">
                {value.title}
              </h3>
              <p className="text-[#3C4A59]">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
            alt="Family gathering"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background" />
        </div>

        <motion.div
          className="mx-auto max-w-4xl px-6 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8B5A2B]">
            Join the legacy
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-foreground">
            Access the Member Portal
          </h2>
          <p className="mt-4 text-foreground/70">
            Update profiles, support your branch, and keep every story aligned.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/login"
              className="rounded-full bg-[#F5C58A] px-8 py-3 text-sm font-semibold text-[#0B1B2B] shadow-lg shadow-[#F5C58A]/30 transition-transform hover:scale-[1.02]"
            >
              Go to Member Portal
            </Link>
            <Link
              href="/member"
              className="rounded-full border border-[#0B1B2B]/20 px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
            >
              View Dashboard
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
