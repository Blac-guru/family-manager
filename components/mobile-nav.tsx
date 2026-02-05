"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { easeInOut } from "framer-motion";
import clsx from "clsx";

export default function MobileNav({
  scrolled = false,
}: {
  scrolled?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [membershipOpen, setMembershipOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (menuRef.current && menuRef.current.contains(target)) return;
      setMenuOpen(false);
      setMembershipOpen(false);
    };
    if (menuOpen) document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const submenuVariants = {
    closed: { opacity: 0, height: 0, transition: { duration: 0.18 } },
    open: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.3, ease: easeInOut },
    },
  };

  return (
    <>
      <button
        onClick={() => setMenuOpen((s) => !s)}
        className={clsx(
          "md:hidden focus:outline-none z-[60] transition-colors",
          scrolled ? "text-foreground" : "text-white",
        )}
        aria-label="Toggle Menu"
        aria-expanded={menuOpen}
      >
        {!menuOpen ? (
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        ) : (
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        )}
      </button>

      {menuOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity" />
      )}

      <div
        id="mobile-menu"
        ref={menuRef}
        className={clsx(
          "fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-md z-50 shadow-xl px-6 py-6 flex flex-col gap-4 text-lg transition-transform duration-300",
          menuOpen ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="hover:text-accent"
        >
          Home
        </Link>

        <Link
          href="/about"
          onClick={() => setMenuOpen(false)}
          className="hover:text-accent"
        >
          About
        </Link>

        <Link
          href="/projects"
          onClick={() => setMenuOpen(false)}
          className="hover:text-accent"
        >
          Family Programs
        </Link>

        <div className="w-full">
          <button
            onClick={() => setMembershipOpen((s) => !s)}
            aria-expanded={membershipOpen}
            className="w-full flex items-center justify-between px-0 py-2 text-left hover:text-accent focus:outline-none"
          >
            <span>Member Portal</span>
            <svg
              className={clsx(
                "w-5 h-5 transform transition-transform",
                membershipOpen && "rotate-180",
              )}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <AnimatePresence initial={false}>
            {membershipOpen && (
              <motion.div
                initial="closed"
                animate="open"
                exit="closed"
                variants={submenuVariants}
                className="overflow-hidden"
              >
                <div className="mt-2 flex flex-col gap-2 pl-3">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="py-2 hover:text-accent"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/member"
                    onClick={() => setMenuOpen(false)}
                    className="py-2 hover:text-accent"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/member/members"
                    onClick={() => setMenuOpen(false)}
                    className="py-2 hover:text-accent"
                  >
                    Member Directory
                  </Link>
                  <Link
                    href="/member/profile"
                    onClick={() => setMenuOpen(false)}
                    className="py-2 hover:text-accent"
                  >
                    My Profile
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link
          href="/member/members"
          onClick={() => setMenuOpen(false)}
          className="hover:text-accent"
        >
          Member Directory
        </Link>

        <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="px-6 py-3 bg-accent/10 text-accent text-sm font-medium rounded border border-accent/30 hover:bg-accent/20 transition-all text-center"
          >
            🔐 Member Portal
          </Link>
        </div>
      </div>
    </>
  );
}
