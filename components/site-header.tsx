"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import MobileNav from "@/components/mobile-nav";
import MembershipDropdown from "@/components/membership-dropdown";
import clsx from "clsx";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const hero = document.querySelector(
        ".hero-section",
      ) as HTMLElement | null;
      const threshold = hero ? hero.offsetHeight - 80 : 40;
      setScrolled(window.scrollY > threshold);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent border-transparent",
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={clsx(
            "text-xl font-bold tracking-tight transition-colors",
            scrolled ? "text-foreground" : "text-white",
          )}
        >
          Family Management System
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={clsx(
              "text-sm transition-colors",
              scrolled
                ? "text-foreground/80 hover:text-foreground"
                : "text-white hover:text-white",
            )}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={clsx(
              "text-sm transition-colors",
              scrolled
                ? "text-foreground/80 hover:text-foreground"
                : "text-white hover:text-white",
            )}
          >
            About
          </Link>

          <Link
            href="/projects"
            className={clsx(
              "text-sm transition-colors",
              scrolled
                ? "text-foreground/80 hover:text-foreground"
                : "text-white hover:text-white",
            )}
          >
            Family Programs
          </Link>

          {/* Desktop Dropdown */}
          <MembershipDropdown scrolled={scrolled} />
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className={clsx(
              "px-4 py-2 text-sm font-medium rounded transition-all border",
              scrolled
                ? "bg-accent/10 text-accent border-accent/30 hover:bg-accent/20"
                : "bg-white/10 text-white border-white/30 hover:bg-white/20",
            )}
            title="Member Portal"
          >
            🔐 Member Portal
          </Link>
        </div>

        {/* Mobile Menu */}
        <MobileNav scrolled={scrolled} />
      </nav>
    </header>
  );
}
