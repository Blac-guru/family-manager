"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  LogOut,
  Home,
  User,
  Users,
  MessageCircle,
  Zap,
  Heart,
  BookOpen,
  AlertCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Member } from "@/lib/types/member";
import { getMemberData, getDefaultMember } from "@/lib/services/firestore";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { logoutUser, getAuthenticatedMemberId } from "@/lib/services/auth";

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [member, setMember] = useState<Member | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  // Close sidebar when tapping/clicking outside on mobile
  useEffect(() => {
    if (!sidebarOpen) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (sidebarRef.current && sidebarRef.current.contains(target)) return;
      setSidebarOpen(false);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [sidebarOpen]);

  useEffect(() => {
    const loadMember = async () => {
      // Try to get the authenticated member ID from session
      const memberId = getAuthenticatedMemberId();

      let memberData: Member | null = null;

      if (memberId) {
        // Fetch the specific member based on their ID
        memberData = await getMemberData(memberId);
      }

      // If no authenticated member or fetch failed, use default
      if (!memberData) {
        memberData = getDefaultMember();
      }

      setMember(memberData);
      setLoading(false);
    };

    loadMember();
  }, []);

  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  if (loading || !member) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-accent rounded-full animate-pulse mx-auto mb-4" />
          <p className="text-foreground/60">Loading your portal...</p>
        </div>
      </div>
    );
  }

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];
  const navItems = [
    {
      label: "Dashboard",
      href: "/member",
      icon: Home,
    },
    {
      label: "Profile",
      href: "/member/profile",
      icon: User,
    },
    {
      label: "Members",
      href: "/member/members",
      icon: Users,
    },
    {
      label: "Family Chat",
      href: "/member/chat",
      icon: MessageCircle,
    },
    {
      label: "Contributions",
      href: "/member/contributions",
      icon: Zap,
    },
    {
      label: "Coverage",
      href: "/member/insurance",
      icon: Heart,
    },
    {
      label: "Resources",
      href: "/member/perks",
      icon: BookOpen,
    },
    {
      label: "Tasks",
      href: "/member/responsibilities",
      icon: AlertCircle,
    },
  ];

  const isActive = (href: string) => {
    if (href === "/member") {
      return pathname === "/member";
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#0B1B2B]/65 backdrop-blur-xl shadow-lg"
      >
        <div className="flex items-center justify-between px-4 h-16">
          <Link href="/member" className="flex items-center gap-2 flex-1">
            <div
              className={`text-2xl bg-gradient-to-br ${memberTypeInfo.color} bg-clip-text text-transparent`}
            >
              {memberTypeInfo.icon}
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-sm font-bold text-white">
                {member.profile.firstName}
              </span>
              <span className="text-xs text-white/70">
                {memberTypeInfo.label}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "px-3 py-1.5 text-sm font-medium rounded transition-all duration-200",
                  isActive(item.href)
                    ? "text-white bg-white/15 shadow-sm"
                    : "text-white/70 hover:text-white hover:bg-white/10",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handleLogout}
              title="Logout from member portal"
              className="p-2 rounded transition-all duration-200 text-white/70 hover:text-white hover:bg-white/10"
            >
              <LogOut size={18} />
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded transition-all duration-200 hover:bg-white/10"
            >
              {sidebarOpen ? (
                <X size={20} className="text-white" />
              ) : (
                <Menu size={20} className="text-white" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black z-20 md:hidden"
            />
            <motion.div
              ref={sidebarRef}
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.2 }}
              className="fixed top-16 left-0 bottom-0 w-64 bg-card border-r border-border z-30 md:hidden overflow-y-auto"
            >
              <div className="p-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={clsx(
                        "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                        isActive(item.href)
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-foreground/70 hover:bg-foreground/10",
                      )}
                    >
                      <Icon size={18} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-16 pb-8">
        <div className="md:hidden h-4" />
        {children}
      </main>
    </div>
  );
}
