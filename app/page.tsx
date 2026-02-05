"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative overflow-hidden text-white">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600"
            alt="Family gathering"
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F2A3A]/90 via-[#223549]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B2431]/50 via-transparent to-[#1E2A38]" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.p
              className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5C58A]"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              Family Operations Suite
            </motion.p>
            <motion.h1
              className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              Manage your family with clarity, care, and confidence.
            </motion.h1>
            <motion.p
              className="max-w-xl text-base text-white/80 sm:text-lg"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            >
              A single home for member profiles, lineage, events, and
              contributions—built for long‑term family stewardship.
            </motion.p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/login"
                className="rounded-full bg-[#F5C58A] px-6 py-3 text-sm font-semibold text-[#0B1B2B] shadow-lg shadow-[#F5C58A]/30 transition-transform hover:scale-[1.02]"
              >
                Access Member Portal
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Family Charter
              </Link>
            </div>
            <div className="grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Branches", value: "8+" },
                { label: "Active Members", value: "320" },
                { label: "Family Records", value: "1,240" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-center backdrop-blur"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.08 * index,
                    ease: "easeOut",
                  }}
                >
                  <div className="text-2xl font-semibold text-white">
                    {item.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-white/60">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 1.1, delay: 0.1, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            <div className="relative h-[420px] w-full max-w-md">
              <motion.div
                className="absolute left-6 top-6 h-60 w-60 rounded-3xl bg-[#F5C58A]/20 shadow-2xl"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
              <motion.img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=900"
                alt="Family profile"
                className="absolute right-0 top-0 h-64 w-64 rounded-3xl object-cover shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
              />
              <motion.img
                src="https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=900"
                alt="Family archive"
                className="absolute bottom-0 left-0 h-56 w-72 rounded-3xl object-cover shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 1.1, delay: 0.1, ease: "easeOut" }}
              />
              <motion.div
                className="absolute bottom-6 right-6 rounded-2xl bg-white px-5 py-4 text-[#0B1B2B] shadow-xl"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              >
                <p className="text-xs uppercase tracking-widest text-[#8B5A2B]">
                  Live Updates
                </p>
                <p className="mt-1 text-sm font-semibold">
                  12 profiles updated this week
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Preview */}
      <section className="relative w-full overflow-hidden py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-10 top-10 h-64 w-64 rounded-full bg-[#CFAF7E]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#223549]/25 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 rounded-[32px] border border-[#2A3644]/60 bg-[#F2E8DD]/85 px-6 py-10 shadow-2xl backdrop-blur-sm lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8B5A2B]">
              Our mission
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Built for stewardship, designed for everyday family life.
            </h2>
            <p className="text-base text-[#3C4A59]">
              Keep accurate records, support each other, and preserve family
              history with tools for members, branches, and shared memories.
            </p>

            <div className="space-y-4">
              {[
                "Structured profiles for every generation",
                "Branch visibility and leadership alignment",
                "Shared milestones, contributions, and stories",
              ].map((line, index) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="flex items-start gap-3 rounded-2xl border border-[#E7DCCF] bg-white px-4 py-3"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#F5C58A]" />
                  <p className="text-sm text-[#3C4A59]">{line}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="inline-flex rounded-full border border-[#0B1B2B]/10 bg-[linear-gradient(90deg,#0B1B2B14,#F5C58A33,#0B1B2B14)] bg-[length:200%_100%] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#0B1B2B]"
            >
              Always in sync across branches
            </motion.div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute -left-6 top-6 h-52 w-52 rounded-3xl bg-white shadow-2xl"
            />
            <motion.img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1200"
              alt="Family tree"
              className="relative z-10 h-64 w-full rounded-3xl object-cover shadow-xl"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <motion.img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1200"
              alt="Family gathering"
              className="absolute right-0 top-40 z-20 h-52 w-72 rounded-3xl object-cover shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="absolute -bottom-6 left-10 z-30 rounded-2xl border border-[#E7DCCF] bg-white px-5 py-4 shadow-xl"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#8B5A2B]">
                Family Storyline
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0B1B2B]">
                4 generations connected in one view
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section
        id="membership"
        className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24"
      >
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Family Services
          </motion.h2>
          <motion.p
            className="text-foreground/60 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
          >
            Everything you need to manage members, preserve heritage, and
            connect across branches.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Link
              href="/member/members"
              className="group relative block rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 -z-10">
                <motion.img
                  src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
                  alt="Member directory"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  initial={{ scale: 1.02, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              </div>
              <motion.div
                className="relative p-8 md:p-10 flex flex-col justify-end h-64"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
              >
                <div className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">
                  Members
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Member Directory
                </h3>
                <p className="text-white/80 mb-4">
                  Manage profiles, relationships, and contact details.
                </p>
                <div className="inline-flex items-center gap-3 text-accent font-medium">
                  Open Directory →
                </div>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.05, ease: "easeOut" }}
          >
            <Link
              href="/member"
              className="group relative block rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 -z-10">
                <motion.img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
                  alt="Family overview"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  initial={{ scale: 1.02, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              </div>
              <motion.div
                className="relative p-8 md:p-10 flex flex-col justify-end h-64"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
              >
                <div className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">
                  Dashboard
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Family Overview
                </h3>
                <p className="text-white/80 mb-4">
                  See key updates, upcoming events, and family activity.
                </p>
                <div className="inline-flex items-center gap-3 text-accent font-medium">
                  Go to Dashboard →
                </div>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <Link
              href="/member/chat"
              className="group relative block rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 -z-10 grid grid-cols-2 grid-rows-2 gap-0">
                <motion.img
                  src="https://images.unsplash.com/photo-1520975698519-59c042e8a6b6?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
                  alt="Family chat"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.02, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                />
                <motion.img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
                  alt="Messages"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.02, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                />
                <motion.img
                  src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
                  alt="Group chat"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.02, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                />
                <motion.img
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
                  alt="Family updates"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.02, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              </div>
              <motion.div
                className="relative p-8 md:p-10 flex flex-col justify-end h-64"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
              >
                <div className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">
                  Connections
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Family Chat
                </h3>
                <p className="text-white/80 mb-4">
                  Stay in touch across branches with real-time updates.
                </p>
                <div className="inline-flex items-center gap-3 text-accent font-medium">
                  Open Chat →
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 text-center text-sm text-foreground/60"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          More tools become available once you sign in to the member portal.
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 -z-10">
          <motion.img
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1470"
            alt="Family gathering"
            className="w-full h-full object-cover opacity-40"
            initial={{ opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
        >
          <motion.span
            className="text-accent font-semibold tracking-widest uppercase text-sm"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Next Step
          </motion.span>

          <motion.h2
            className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Ready to organize your family?
          </motion.h2>

          <motion.p
            className="text-foreground/75 text-lg mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.05, ease: "easeOut" }}
          >
            Sign in to manage profiles, update branches, and keep everyone
            connected with accurate information.
          </motion.p>

          <motion.div
            className="flex justify-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <Link
              href="/login"
              className="inline-block px-10 py-3 bg-accent text-accent-foreground font-semibold rounded-lg text-base shadow-lg hover:scale-[1.02] hover:opacity-95 transition-transform"
            >
              Go to Member Portal
            </Link>
            <Link
              href="/about"
              className="inline-block px-6 py-3 border border-foreground/20 text-foreground rounded-lg text-base hover:bg-foreground/5 transition-colors"
            >
              Learn More
            </Link>
          </motion.div>

          <motion.p
            className="text-xs text-foreground/50 tracking-wide uppercase mt-6"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            * Member access is required to view private family details.
          </motion.p>
        </motion.div>
      </section>
    </div>
  );
}
