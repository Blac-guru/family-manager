"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Star, Lock, CheckCircle2 } from "lucide-react";
import { Perk } from "@/lib/types/member";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";

const PERK_CATEGORY_INFO = {
  mentorship: {
    label: "Mentorship",
    icon: "🎯",
    color: "from-blue-500 to-blue-600",
  },
  networking: {
    label: "Networking",
    icon: "🤝",
    color: "from-purple-500 to-purple-600",
  },
  learning: {
    label: "Learning & Development",
    icon: "📚",
    color: "from-green-500 to-green-600",
  },
  financial: {
    label: "Financial",
    icon: "💰",
    color: "from-yellow-500 to-yellow-600",
  },
  resources: {
    label: "Resources",
    icon: "📦",
    color: "from-indigo-500 to-indigo-600",
  },
  events: {
    label: "Events",
    icon: "🎪",
    color: "from-pink-500 to-pink-600",
  },
};

export default function MemberPerks() {
  const { member, loading } = useAuthenticatedMember();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [perksList, setPerksList] = useState<Perk[]>([]);

  useEffect(() => {
    if (member && member.perks) {
      setPerksList(member.perks);
    }
  }, [member]);

  if (loading) {
    return (
      <div className="member-gradient min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#F5C58A] rounded-full animate-pulse mx-auto mb-4" />
            <p className="text-white/70">Loading resources...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!member || perksList.length === 0) {
    return (
      <div className="member-gradient min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center">
            <p className="text-white/70">No resources available</p>
          </div>
        </div>
      </div>
    );
  }

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];
  const perks = perksList;
  const categories = [...new Set(perks.map((p) => p.category))];

  const filteredPerks = selectedCategory
    ? perks.filter((p) => p.category === selectedCategory)
    : perks;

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
                  Resources
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-2 mt-3">
                  Family Resources & Benefits
                </h1>
                <p className="text-white/80 text-lg">
                  Resources available for {memberTypeInfo.label}
                </p>
              </div>
              <div className="text-6xl hidden md:block opacity-30">
                {memberTypeInfo.icon}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#8B5A2B] mb-1">
                  {perks.length}
                </p>
                <p className="text-sm text-[#3C4A59]">
                  Total Resources Available
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-green-500 mb-1">
                  {perks.filter((p) => p.status === "available").length}
                </p>
                <p className="text-sm text-[#3C4A59]">Currently Available</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-purple-500 mb-1">
                  {perks.filter((p) => p.status === "coming_soon").length}
                </p>
                <p className="text-sm text-[#3C4A59]">Coming Soon</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === null
                  ? "bg-[#0B1B2B] text-white"
                  : "border border-[#E7DCCF] text-white/80 hover:border-[#F5C58A]"
              }`}
            >
              All Resources
            </button>
            {categories.map((category) => {
              const categoryInfo =
                PERK_CATEGORY_INFO[category as keyof typeof PERK_CATEGORY_INFO];
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    selectedCategory === category
                      ? "bg-[#0B1B2B] text-white"
                      : "border border-[#E7DCCF] text-white/80 hover:border-[#F5C58A]"
                  }`}
                >
                  <span>{categoryInfo.icon}</span>
                  {categoryInfo.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Perks Grid */}
        <motion.div
          key={selectedCategory}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPerks.length > 0 ? (
            filteredPerks.map((perk, index) => {
              const categoryInfo =
                PERK_CATEGORY_INFO[
                  perk.category as keyof typeof PERK_CATEGORY_INFO
                ];

              return (
                <motion.div key={perk.id} variants={itemVariants}>
                  <Card
                    className={`h-full border-white/10 bg-white/90 hover:border-[#F5C58A] hover:shadow-2xl transition-all overflow-hidden ${
                      perk.status === "coming_soon" ? "opacity-75" : ""
                    }`}
                  >
                    {/* Status Badge */}
                    {perk.status === "coming_soon" && (
                      <div className="bg-yellow-500/20 border-b border-yellow-500/30 px-4 py-2">
                        <p className="text-xs font-semibold text-yellow-700">
                          Coming Soon
                        </p>
                      </div>
                    )}

                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="text-4xl">{perk.icon}</div>
                        {perk.status === "available" ? (
                          <CheckCircle2 size={20} className="text-green-500" />
                        ) : (
                          <Lock size={20} className="text-[#3C4A59]/50" />
                        )}
                      </div>
                      <CardTitle className="text-lg text-[#0B1B2B]">
                        {perk.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <p className="text-sm text-[#3C4A59] mb-4">
                        {perk.description}
                      </p>

                      <div className="flex items-center gap-2">
                        <span
                          className={`bg-gradient-to-r ${categoryInfo.color} bg-clip-text text-transparent text-xs font-semibold`}
                        >
                          {categoryInfo.label}
                        </span>
                      </div>
                    </CardContent>

                    <div className="border-t border-[#E7DCCF] px-4 py-3 bg-[#0B1B2B]/5">
                      <a
                        href={
                          perk.status === "available"
                            ? `/member/perks/${perk.id}`
                            : "#"
                        }
                        target={
                          perk.status === "available" ? "_blank" : undefined
                        }
                        rel={
                          perk.status === "available"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        onClick={(e) => {
                          if (perk.status !== "available") {
                            e.preventDefault();
                          }
                        }}
                        className={`block w-full py-2 px-3 rounded font-medium text-sm transition-all text-center ${
                          perk.status === "available"
                            ? "bg-[#0B1B2B] text-white hover:opacity-90 cursor-pointer"
                            : "bg-[#0B1B2B]/10 text-[#3C4A59] cursor-not-allowed"
                        }`}
                      >
                        {perk.status === "available"
                          ? "Learn More"
                          : "Unavailable"}
                      </a>
                    </div>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12">
              <BookOpen size={48} className="mx-auto text-white/30 mb-4" />
              <p className="text-white/70 text-lg">
                No perks found in this category
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
