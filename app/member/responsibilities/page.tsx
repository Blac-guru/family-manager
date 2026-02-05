"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Target,
  Filter,
  RotateCw,
} from "lucide-react";
import { Responsibility } from "@/lib/types/member";
import { updateResponsibilityStatus } from "@/lib/services/firestore";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";

export default function MemberResponsibilities() {
  const { member, loading } = useAuthenticatedMember();
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");
  const [responsibilities, setResponsibilities] = useState<Responsibility[]>(
    [],
  );

  useEffect(() => {
    if (member && member.responsibilities) {
      setResponsibilities(member.responsibilities);
    }
  }, [member]);

  if (loading || !member || responsibilities.length === 0) return null;

  // Filter responsibilities
  let filtered = responsibilities;
  if (filter === "completed") {
    filtered = responsibilities.filter((r) => r.completed);
  } else if (filter === "pending") {
    filtered = responsibilities.filter((r) => !r.completed);
  }

  // Calculate stats
  const completedCount = responsibilities.filter((r) => r.completed).length;
  const pendingCount = responsibilities.filter((r) => !r.completed).length;
  const completionPercentage =
    responsibilities.length > 0
      ? Math.round((completedCount / responsibilities.length) * 100)
      : 0;

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];

  const handleToggleResponsibility = async (id: string, completed: boolean) => {
    await updateResponsibilityStatus(member.profile.id, id, !completed);
    setResponsibilities(
      responsibilities.map((r) =>
        r.id === id ? { ...r, completed: !completed } : r,
      ),
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const getFrequencyIcon = (frequency: string) => {
    switch (frequency) {
      case "monthly":
        return "📅";
      case "quarterly":
        return "📆";
      case "annually":
        return "📋";
      case "ongoing":
        return "♾️";
      default:
        return "📌";
    }
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case "monthly":
        return "from-blue-500 to-blue-600";
      case "quarterly":
        return "from-purple-500 to-purple-600";
      case "annually":
        return "from-green-500 to-green-600";
      case "ongoing":
        return "from-red-500 to-red-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <div className="member-gradient min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          className="mb-8"
        >
          <div
            className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-r ${memberTypeInfo.color} p-8 text-white shadow-2xl`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_55%)]" />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                  Tasks
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-2 mt-3">
                  Family Tasks
                </h1>
                <p className="text-white/80 text-lg">
                  Track and manage shared family tasks
                </p>
              </div>
              <div className="text-6xl hidden md:block opacity-30">
                {memberTypeInfo.icon}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardContent className="pt-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-[#0B1B2B] mb-4">
                  Your Progress
                </h2>
                <div className="w-32 h-32 mx-auto mb-6">
                  <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-[#0B1B2B]/20"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-[#8B5A2B]"
                      strokeDasharray={`${(
                        (completionPercentage / 100) *
                        2 *
                        Math.PI *
                        54
                      ).toFixed(2)} ${(2 * Math.PI * 54).toFixed(2)}`}
                      strokeDashoffset="0"
                      transform="rotate(-90 60 60)"
                    />
                    <text
                      x="60"
                      y="65"
                      textAnchor="middle"
                      fontSize="28"
                      fontWeight="bold"
                      fill="currentColor"
                      className="text-[#8B5A2B]"
                    >
                      {completionPercentage}%
                    </text>
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                  <p className="text-2xl font-bold text-green-500">
                    {completedCount}
                  </p>
                  <p className="text-sm text-[#3C4A59]">Completed</p>
                </div>
                <div className="text-center p-4 bg-yellow-500/10 rounded-2xl">
                  <p className="text-2xl font-bold text-yellow-500">
                    {pendingCount}
                  </p>
                  <p className="text-sm text-[#3C4A59]">Pending</p>
                </div>
                <div className="text-center p-4 bg-[#0B1B2B]/10 rounded-2xl">
                  <p className="text-2xl font-bold text-[#0B1B2B]">
                    {responsibilities.length}
                  </p>
                  <p className="text-sm text-[#3C4A59]">Total</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Filter size={20} className="text-white/70" />
            <span className="text-sm font-medium text-white/70">
              Filter by:
            </span>
            <div className="flex gap-2">
              {["all", "completed", "pending"].map((option) => (
                <button
                  key={option}
                  onClick={() =>
                    setFilter(option as "all" | "completed" | "pending")
                  }
                  className={`px-4 py-2 text-sm font-medium rounded transition-all capitalize ${
                    filter === option
                      ? "bg-[#0B1B2B] text-white"
                      : "border border-[#E7DCCF] text-white/80 hover:border-[#F5C58A]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Responsibilities by Frequency */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="space-y-8"
        >
          {["ongoing", "monthly", "quarterly", "annually"].map((freq) => {
            const frequencyResponsibilities = filtered.filter(
              (r) => r.frequency === freq,
            );

            if (frequencyResponsibilities.length === 0) return null;

            return (
              <motion.div key={freq} variants={itemVariants}>
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                    <span className="text-2xl">{getFrequencyIcon(freq)}</span>
                    {freq.charAt(0).toUpperCase() + freq.slice(1)}{" "}
                    Responsibilities
                  </h3>
                </div>

                <div className="space-y-3">
                  {frequencyResponsibilities.map((resp, index) => (
                    <motion.div
                      key={resp.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card
                        className={`cursor-pointer border-white/10 bg-white/90 hover:border-[#F5C58A] hover:shadow-2xl transition-all ${
                          resp.completed
                            ? "border-green-500/50 bg-green-500/10"
                            : ""
                        }`}
                      >
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            {/* Checkbox */}
                            <button
                              onClick={() =>
                                handleToggleResponsibility(
                                  resp.id,
                                  resp.completed,
                                )
                              }
                              className="mt-1 flex-shrink-0"
                            >
                              {resp.completed ? (
                                <CheckCircle2
                                  size={24}
                                  className="text-green-500"
                                />
                              ) : (
                                <div className="w-6 h-6 rounded-full border-2 border-[#3C4A59]/40 hover:border-[#F5C58A] transition-colors" />
                              )}
                            </button>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <h4
                                className={`text-lg font-semibold mb-1 ${
                                  resp.completed
                                    ? "text-[#3C4A59]/70 line-through"
                                    : "text-[#0B1B2B]"
                                }`}
                              >
                                {resp.title}
                              </h4>
                              <p
                                className={`text-sm mb-3 ${
                                  resp.completed
                                    ? "text-[#3C4A59]/60"
                                    : "text-[#3C4A59]"
                                }`}
                              >
                                {resp.description}
                              </p>

                              <div className="flex flex-wrap items-center gap-3 text-xs">
                                <span
                                  className={`px-3 py-1 rounded-full bg-gradient-to-r ${getFrequencyColor(
                                    resp.frequency,
                                  )} text-white font-medium capitalize`}
                                >
                                  {resp.frequency}
                                </span>

                                {resp.dueDate && (
                                  <span className="flex items-center gap-1 text-[#3C4A59]">
                                    <Clock size={14} />
                                    Due:{" "}
                                    {new Date(resp.dueDate).toLocaleDateString(
                                      "en-US",
                                      {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                      },
                                    )}
                                  </span>
                                )}

                                {resp.completed && (
                                  <span className="flex items-center gap-1 text-green-600">
                                    <CheckCircle2 size={14} />
                                    Completed
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Status Badge */}
                            <div className="flex-shrink-0">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                  resp.completed
                                    ? "bg-green-500/20 text-green-700"
                                    : "bg-yellow-500/20 text-yellow-700"
                                }`}
                              >
                                {resp.completed ? "Done" : "Pending"}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center py-12"
          >
            {filter === "completed" ? (
              <>
                <RotateCw size={48} className="mx-auto text-white/30 mb-4" />
                <p className="text-white/70 text-lg">
                  No completed responsibilities yet.
                </p>
              </>
            ) : (
              <>
                <AlertCircle size={48} className="mx-auto text-white/30 mb-4" />
                <p className="text-white/70 text-lg">
                  No pending responsibilities.
                </p>
              </>
            )}
          </motion.div>
        )}

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target size={20} className="text-[#8B5A2B]" />
                Tips for Success
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-green-500 flex-shrink-0 mt-0.5"
                  />
                  <span className="text-sm text-[#3C4A59]">
                    Set calendar reminders for recurring family tasks
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-green-500 flex-shrink-0 mt-0.5"
                  />
                  <span className="text-sm text-[#3C4A59]">
                    Stay engaged to keep family plans on track
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-green-500 flex-shrink-0 mt-0.5"
                  />
                  <span className="text-sm text-[#3C4A59]">
                    Reach out if you need help with any task
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
