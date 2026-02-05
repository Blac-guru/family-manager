"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Shield,
  AlertCircle,
  CheckCircle2,
  Calendar,
  DollarSign,
  Info,
} from "lucide-react";
import { InsuranceCover } from "@/lib/types/member";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";

const COVER_TYPE_INFO = {
  health: {
    label: "Health Insurance",
    icon: "🏥",
    color: "from-red-500 to-red-600",
  },
  life: {
    label: "Life Insurance",
    icon: "🛡️",
    color: "from-blue-500 to-blue-600",
  },
  business: {
    label: "Business Coverage",
    icon: "💼",
    color: "from-indigo-500 to-indigo-600",
  },
  disability: {
    label: "Disability Coverage",
    icon: "🦽",
    color: "from-orange-500 to-orange-600",
  },
  wellness: {
    label: "Wellness",
    icon: "💪",
    color: "from-green-500 to-green-600",
  },
};

export default function MemberInsurance() {
  const { member, loading } = useAuthenticatedMember();
  const [filter, setFilter] = useState<
    "all" | "active" | "inactive" | "pending"
  >("active");
  const [selectedCover, setSelectedCover] = useState<InsuranceCover | null>(
    null,
  );

  useEffect(() => {
    if (member) {
      if (member.insurance.covers.length > 0) {
        setSelectedCover(member.insurance.covers[0]);
      }
    }
  }, [member]);

  if (loading || !member) return null;

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];
  const insurance = member.insurance;
  const activeCover = insurance.covers.filter((c) => c.status === "active");
  const inactiveCover = insurance.covers.filter((c) => c.status === "inactive");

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
      case "active":
        return <CheckCircle2 size={16} className="text-green-500" />;
      case "inactive":
        return <AlertCircle size={16} className="text-red-500" />;
      case "pending":
        return <AlertCircle size={16} className="text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-700";
      case "inactive":
        return "bg-red-500/10 text-red-700";
      case "pending":
        return "bg-yellow-500/10 text-yellow-700";
      default:
        return "bg-foreground/5 text-foreground/70";
    }
  };

  const getCoverTypeInfo = (type: string) => {
    return (
      COVER_TYPE_INFO[type as keyof typeof COVER_TYPE_INFO] ||
      COVER_TYPE_INFO.health
    );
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
                  Coverage
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-2 mt-3">
                  Family Coverage
                </h1>
                <p className="text-white/80 text-lg">
                  View and manage your family coverage plans
                </p>
              </div>
              <div className="text-6xl hidden md:block opacity-30">
                {memberTypeInfo.icon}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Insurance Summary */}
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
                  <Heart size={16} className="text-[#8B5A2B]" />
                  Active Coverage Plans
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#0B1B2B] mb-1">
                  {activeCover.length}
                </div>
                <p className="text-xs text-[#3C4A59]">coverage plans</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground/60 flex items-center gap-2">
                  <DollarSign size={16} className="text-green-500" />
                  Total Premium
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-500 mb-1">
                  ${insurance.totalPremium.toLocaleString()}
                </div>
                <p className="text-xs text-[#3C4A59]">total cost</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground/60 flex items-center gap-2">
                  <Calendar size={16} className="text-blue-500" />
                  Renewal Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm font-bold text-[#0B1B2B] mb-1">
                  {new Date(insurance.renewalDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <p className="text-xs text-[#3C4A59]">next renewal</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Active Coverage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle2 size={24} className="text-green-400" />
            Active Coverage
          </h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {activeCover.map((cover, index) => {
              const typeInfo = getCoverTypeInfo(cover.type);

              return (
                <motion.div key={cover.id} variants={itemVariants}>
                  <Card
                    className={`h-full cursor-pointer border-white/10 bg-white/90 shadow-xl hover:border-[#F5C58A]/60 transition-all ${
                      selectedCover?.id === cover.id
                        ? "border-[#F5C58A] ring-2 ring-[#F5C58A]/20"
                        : ""
                    }`}
                    onClick={() => setSelectedCover(cover)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="text-4xl">{typeInfo.icon}</div>
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 capitalize ${getStatusColor(
                            cover.status,
                          )}`}
                        >
                          {getStatusIcon(cover.status)}
                          {cover.status}
                        </span>
                      </div>
                      <CardTitle className="text-lg text-[#0B1B2B]">
                        {cover.name}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <p className="text-sm text-[#3C4A59]">{cover.coverage}</p>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2 bg-[#0B1B2B]/5 rounded">
                          <p className="text-[#3C4A59]">Coverage Limit</p>
                          <p className="font-bold text-[#0B1B2B]">
                            ${cover.limit.toLocaleString()}
                          </p>
                        </div>
                        <div className="p-2 bg-[#0B1B2B]/5 rounded">
                          <p className="text-[#3C4A59]">Premium</p>
                          <p className="font-bold text-[#0B1B2B]">
                            ${cover.premium}/year
                          </p>
                        </div>
                      </div>

                      <div className="text-xs text-[#3C4A59]">
                        <p>
                          Active:{" "}
                          {new Date(cover.startDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                        {cover.endDate && (
                          <p>
                            Until:{" "}
                            {new Date(cover.endDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Selected Coverage Details */}
        {selectedCover && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info size={20} className="text-[#8B5A2B]" />
                  Coverage Details: {selectedCover.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-[#0B1B2B] mb-3">
                      Included Benefits
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedCover.benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-3 bg-[#0B1B2B]/5 rounded"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-green-500 mt-0.5 flex-shrink-0"
                          />
                          <span className="text-sm text-[#0B1B2B]">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#E7DCCF] pt-6">
                    <h3 className="font-semibold text-[#0B1B2B] mb-3">
                      Premium Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#F5C58A]/15 rounded">
                        <p className="text-sm text-[#3C4A59] mb-1">
                          Annual Premium
                        </p>
                        <p className="text-2xl font-bold text-[#8B5A2B]">
                          ${selectedCover.premium}/year
                        </p>
                        <p className="text-xs text-[#3C4A59] mt-1">
                          ${(selectedCover.premium / 12).toFixed(2)}/month
                        </p>
                      </div>
                      <div className="p-4 bg-green-500/10 rounded">
                        <p className="text-sm text-[#3C4A59] mb-1">
                          Coverage Limit
                        </p>
                        <p className="text-2xl font-bold text-green-500">
                          ${selectedCover.limit.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-3 bg-[#0B1B2B] text-white rounded font-medium hover:opacity-90 transition-opacity">
                    Manage Coverage
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Inactive Coverage */}
        {inactiveCover.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <AlertCircle size={24} className="text-yellow-400" />
              Inactive Coverage
            </h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {inactiveCover.map((cover) => {
                const typeInfo = getCoverTypeInfo(cover.type);

                return (
                  <motion.div key={cover.id} variants={itemVariants}>
                    <Card className="opacity-90 border-white/10 bg-white/80 shadow-xl">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="text-4xl opacity-50">
                            {typeInfo.icon}
                          </div>
                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 capitalize ${getStatusColor(
                              cover.status,
                            )}`}
                          >
                            {getStatusIcon(cover.status)}
                            {cover.status}
                          </span>
                        </div>
                        <CardTitle className="text-lg text-[#0B1B2B]">
                          {cover.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-[#3C4A59]">
                          {cover.coverage}
                        </p>
                        <button className="mt-4 w-full py-2 border border-[#F5C58A] text-[#8B5A2B] rounded font-medium hover:bg-[#F5C58A]/10 transition-colors">
                          Reactivate
                        </button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
