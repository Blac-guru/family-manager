"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";

export default function MembershipDropdown({
  scrolled,
}: {
  scrolled: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span
        className={clsx(
          "cursor-pointer text-sm transition-colors",
          scrolled
            ? "text-foreground/80 hover:text-foreground"
            : "text-white/80 hover:text-white",
        )}
      >
        Member Portal
      </span>

      <AnimatePresence>
        {open && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 mt-2 bg-background border border-border rounded-lg shadow-lg py-3 w-48 z-50"
          >
            <DropdownLink href="/login">Sign In</DropdownLink>
            <DropdownLink href="/member">Dashboard</DropdownLink>
            <DropdownLink href="/member/members">Member Directory</DropdownLink>
            <DropdownLink href="/member/profile">My Profile</DropdownLink>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block px-4 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
    >
      {children}
    </Link>
  );
}
