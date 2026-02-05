"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  TrendingUp,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Download,
  Filter,
} from "lucide-react";
import { MEMBER_TYPE_INFO, CONTRIBUTION_TYPES } from "@/lib/constants/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";

export default function MemberContributions() {
  const { member, loading } = useAuthenticatedMember();
  const [filter, setFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<
    "date-desc" | "date-asc" | "amount-desc"
  >("date-desc");

  if (loading || !member) return null;

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];
  const contributions = member.contributions;

  // Filter contributions
  let filtered = contributions;
  if (filter !== "all") {
    filtered = contributions.filter((c) => c.type === filter);
  }

  // Sort contributions
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "date-asc":
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case "date-desc":
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case "amount-desc":
        return b.amount - a.amount;
      default:
        return 0;
    }
  });

  // Calculate stats
  const totalAmount = contributions.reduce((sum, c) => sum + c.amount, 0);
  const completedAmount = contributions
    .filter((c) => c.status === "completed")
    .reduce((sum, c) => sum + c.amount, 0);
  const pendingAmount = contributions
    .filter((c) => c.status === "pending")
    .reduce((sum, c) => sum + c.amount, 0);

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 size={16} className="text-green-500" />;
      case "pending":
        return <AlertCircle size={16} className="text-yellow-500" />;
      case "failed":
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-700";
      case "pending":
        return "bg-yellow-500/10 text-yellow-700";
      case "failed":
        return "bg-red-500/10 text-red-700";
      default:
        return "bg-foreground/5 text-foreground/70";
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
                  Contributions
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-2 mt-3">
                  Family Contributions
                </h1>
                <p className="text-white/80 text-lg">
                  Track shared contributions and family payments
                </p>
              </div>
              <div className="text-6xl hidden md:block opacity-30">
                {memberTypeInfo.icon}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground/60 flex items-center gap-2">
                  <TrendingUp size={16} className="text-[#8B5A2B]" />
                  Total Family Contributions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#0B1B2B] mb-1">
                  ${totalAmount.toLocaleString()}
                </div>
                <p className="text-xs text-[#3C4A59]">
                  {contributions.length} transactions
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground/60 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  Completed Contributions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-500 mb-1">
                  ${completedAmount.toLocaleString()}
                </div>
                <p className="text-xs text-[#3C4A59]">
                  {contributions.filter((c) => c.status === "completed").length}{" "}
                  transactions
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground/60 flex items-center gap-2">
                  <AlertCircle size={16} className="text-yellow-500" />
                  Pending Contributions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-500 mb-1">
                  ${pendingAmount.toLocaleString()}
                </div>
                <p className="text-xs text-[#3C4A59]">
                  {contributions.filter((c) => c.status === "pending").length}{" "}
                  transactions
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#0B1B2B] mb-3">
                    <Filter size={16} className="inline mr-2" />
                    Filter by Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setFilter("all")}
                      className={`px-3 py-1.5 text-sm rounded font-medium transition-all ${
                        filter === "all"
                          ? "bg-[#0B1B2B] text-white"
                          : "border border-[#E7DCCF] text-[#0B1B2B] hover:border-[#F5C58A]"
                      }`}
                    >
                      All
                    </button>
                    {Object.entries(CONTRIBUTION_TYPES).map(([key, value]) => (
                      <button
                        key={key}
                        onClick={() => setFilter(key)}
                        className={`px-3 py-1.5 text-sm rounded font-medium transition-all flex items-center gap-1 ${
                          filter === key
                            ? "bg-[#0B1B2B] text-white"
                            : "border border-[#E7DCCF] text-[#0B1B2B] hover:border-[#F5C58A]"
                        }`}
                      >
                        <span>{value.icon}</span>
                        {value.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0B1B2B] mb-3">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as
                          | "date-desc"
                          | "date-asc"
                          | "amount-desc",
                      )
                    }
                    className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                  >
                    <option value="date-desc">Newest First</option>
                    <option value="date-asc">Oldest First</option>
                    <option value="amount-desc">Highest Amount</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Transactions List */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Zap size={20} className="text-[#8B5A2B]" />
                  Transaction History
                </span>
                <button className="text-sm text-[#8B5A2B] hover:underline flex items-center gap-1">
                  <Download size={16} />
                  Export
                </button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-0 divide-y divide-[#E7DCCF]">
                {sorted.map((transaction, index) => {
                  const typeInfo =
                    CONTRIBUTION_TYPES[
                      transaction.type as keyof typeof CONTRIBUTION_TYPES
                    ];

                  return (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ delay: index * 0.05 }}
                      className="py-4 first:pt-0 last:pb-0 hover:bg-[#0B1B2B]/5 px-4 -mx-4 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <div className="text-2xl flex-shrink-0">
                            {typeInfo.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-[#0B1B2B]">
                              {transaction.description}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-[#3C4A59] mt-1">
                              <span className="flex items-center gap-1">
                                <Calendar size={14} />
                                {new Date(transaction.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  },
                                )}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full ${getStatusColor(
                                  transaction.status,
                                )} flex items-center gap-1 capitalize`}
                              >
                                {getStatusIcon(transaction.status)}
                                {transaction.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <p className="text-lg font-bold text-[#8B5A2B]">
                            ${transaction.amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-[#3C4A59]">
                            {transaction.currency}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {sorted.length === 0 && (
                <div className="text-center py-12">
                  <Zap size={48} className="mx-auto text-[#3C4A59]/40 mb-4" />
                  <p className="text-[#3C4A59]">No transactions found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Dues */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar size={20} className="text-[#8B5A2B]" />
                Upcoming Dues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contributions
                  .filter((c) => c.dueDate && c.status === "pending")
                  .map((due) => (
                    <div
                      key={due.id}
                      className="flex items-center justify-between p-4 border border-yellow-500/30 rounded-2xl bg-yellow-500/10"
                    >
                      <div>
                        <p className="font-medium text-[#0B1B2B]">
                          {due.description}
                        </p>
                        <p className="text-sm text-[#3C4A59]">
                          Due:{" "}
                          {new Date(due.dueDate!).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-[#0B1B2B] text-white rounded font-medium hover:opacity-90 transition-opacity">
                        Pay Now
                      </button>
                    </div>
                  ))}

                {contributions.filter(
                  (c) => c.dueDate && c.status === "pending",
                ).length === 0 && (
                  <p className="text-center text-[#3C4A59] py-8">
                    No upcoming dues at this time.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
