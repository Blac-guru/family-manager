"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1] as const;
const easeInOut = [0.42, 0, 0.58, 1] as const;

const fadeInUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.25 },
  transition: { duration: 0.8, ease: easeOut },
};

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1B2B] via-[#132336] to-[#1C2F44]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,197,138,0.16),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(133,165,191,0.18),transparent_60%)]" />

      <motion.div
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#F5C58A]/20 blur-3xl"
        animate={{ y: [0, 18, 0], opacity: [0.35, 0.55, 0.35] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: easeInOut,
        }}
      />
      <motion.div
        className="absolute -right-16 bottom-6 h-80 w-80 rounded-full bg-[#5E87A3]/20 blur-3xl"
        animate={{ y: [0, -14, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: easeInOut,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-white">
        <motion.div
          className="grid md:grid-cols-4 gap-8 mb-10"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: easeOut }}
        >
          <motion.div {...fadeInUp}>
            <h3 className="font-semibold text-white mb-3">
              Family Management System
            </h3>
            <p className="text-sm text-white/65">
              Keep families connected and organized.
            </p>
          </motion.div>

          <motion.div {...fadeInUp}>
            <h4 className="text-sm font-semibold text-white/90 mb-4">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link
                  href="/about"
                  className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/member"
                  className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
                >
                  Member Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
                >
                  Family Tree
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div {...fadeInUp}>
            <h4 className="text-sm font-semibold text-white/90 mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link
                  href="/member/members"
                  className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
                >
                  Member Directory
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
                >
                  Terms
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div {...fadeInUp}>
            <h4 className="text-sm font-semibold text-white/90 mb-4">
              Connect
            </h4>
            <div className="flex gap-4 text-sm text-white/70">
              <a
                href="#"
                className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(133,165,191,0.45)]"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(133,165,191,0.45)]"
              >
                Twitter
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/60"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <p>&copy; 2025 Family Management System. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="#"
              className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(245,197,138,0.35)]"
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
