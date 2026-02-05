"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Heart,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";

export default function MemberDashboard() {
  const { member, loading } = useAuthenticatedMember();

  if (loading || !member) return null;

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];
  const completedResponsibilities = member.responsibilities.filter(
    (r) => r.completed,
  ).length;
  const totalContributions = member.contributions.reduce(
    (sum, c) => sum + c.amount,
    0,
  );
  const activeInsuranceCover = member.insurance.covers.filter(
    (c) => c.status === "active",
  );

  const stats = [
    {
      title: "Family Contributions",
      value: `$${totalContributions.toLocaleString()}`,
      description: `${member.contributions.length} transactions`,
      icon: Zap,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Coverage Plans",
      value: activeInsuranceCover.length,
      description: "Coverage plans",
      icon: Heart,
      color: "from-red-500 to-red-600",
    },
    {
      title: "Family Resources",
      value: member.perks.length,
      description: "Available resources",
      icon: BookOpen,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Tasks",
      value: `${completedResponsibilities}/${member.responsibilities.length}`,
      description: "Completed",
      icon: AlertCircle,
      color: "from-green-500 to-green-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="member-gradient relative min-h-screen overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-r ${memberTypeInfo.color} p-8 mb-10 text-white shadow-2xl`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_55%)]" />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                Member Dashboard
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 mt-3">
                Welcome back, {member.profile.firstName}
              </h1>
              <p className="text-white/80 text-lg mb-4">
                {memberTypeInfo.label}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full">
                  Member since{" "}
                  {new Date(member.profile.joinDate).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "short",
                    },
                  )}
                </span>
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full capitalize">
                  Status: {member.profile.status}
                </span>
              </div>
            </div>
            <div className="text-6xl hidden md:block opacity-30">
              {memberTypeInfo.icon}
            </div>
          </div>
        </motion.section>

        {/* Quick Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="border-[#E7DCCF] bg-white/90 shadow-xl">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-sm font-medium text-[#3C4A59]">
                        {stat.title}
                      </CardTitle>
                      <div
                        className={`bg-gradient-to-br ${stat.color} p-2 rounded-lg`}
                      >
                        <Icon size={18} className="text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-[#0B1B2B] mb-1">
                      {stat.value}
                    </div>
                    <p className="text-xs text-[#3C4A59]">{stat.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* Recent Activity / Quick Access */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="border-[#E7DCCF] bg-white/90 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp size={20} className="text-[#8B5A2B]" />
                  Quick Access
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Contributions",
                      description: "View shared contributions",
                      href: "/member/contributions",
                      icon: Zap,
                    },
                    {
                      title: "Coverage",
                      description: "Family coverage details",
                      href: "/member/insurance",
                      icon: Heart,
                    },
                    {
                      title: "Resources",
                      description: "Family resources",
                      href: "/member/perks",
                      icon: BookOpen,
                    },
                    {
                      title: "Tasks",
                      description: "Track family tasks",
                      href: "/member/responsibilities",
                      icon: AlertCircle,
                    },
                    {
                      title: "Profile",
                      description: "Update member info",
                      href: "/member/profile",
                      icon: CheckCircle2,
                    },
                    {
                      title: "Family Chat",
                      description: "Connect with relatives",
                      href: "/member/chat",
                      icon: ArrowRight,
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={index}
                        href={item.href}
                        className="p-4 border border-[#E7DCCF] rounded-2xl bg-white/80 hover:border-[#F5C58A] hover:bg-[#F5C58A]/10 transition-all group"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Icon
                            size={16}
                            className="text-[#8B5A2B] group-hover:scale-110 transition-transform"
                          />
                          <span className="font-medium text-sm text-[#0B1B2B] group-hover:text-[#8B5A2B] transition-colors">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#3C4A59]">
                          {item.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Card className="border-[#E7DCCF] bg-white/90 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock size={20} className="text-[#8B5A2B]" />
                  Upcoming
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {member.responsibilities.slice(0, 3).map((resp) => (
                    <div
                      key={resp.id}
                      className="pb-4 border-b border-border last:border-0 last:pb-0"
                    >
                      <div className="flex items-start gap-2">
                        <div className="mt-1">
                          {resp.completed ? (
                            <CheckCircle2
                              size={16}
                              className="text-green-500"
                            />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-foreground/30" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-[#0B1B2B]">
                            {resp.title}
                          </p>
                          <p className="text-xs text-[#3C4A59] capitalize">
                            {resp.frequency}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Latest Contributions */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card className="border-[#E7DCCF] bg-white/90 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Zap size={20} className="text-[#8B5A2B]" />
                  Recent Contributions
                </span>
                <Link
                  href="/member/contributions"
                  className="text-sm text-[#8B5A2B] hover:underline"
                >
                  View all
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {member.contributions.slice(0, 5).map((contrib) => (
                  <div
                    key={contrib.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#0B1B2B]/5"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm text-[#0B1B2B]">
                        {contrib.description}
                      </p>
                      <p className="text-xs text-[#3C4A59]">
                        {new Date(contrib.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#8B5A2B]">
                        ${contrib.amount.toLocaleString()}
                      </p>
                      <p
                        className={`text-xs capitalize ${
                          contrib.status === "completed"
                            ? "text-green-500"
                            : "text-yellow-500"
                        }`}
                      >
                        {contrib.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
