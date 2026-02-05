"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Edit2,
  Save,
  X,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Shield,
} from "lucide-react";
import { MemberProfile as MemberProfileType } from "@/lib/types/member";
import { updateMemberProfile } from "@/lib/services/firestore";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";

export default function MemberProfile() {
  const { member, loading } = useAuthenticatedMember();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<MemberProfileType>>({});

  const handleSave = async () => {
    if (member) {
      const updated = await updateMemberProfile(member.profile.id, editData);
      if (updated) {
        // In a real app, we'd update the member object
        // For now, just close the edit mode
        setIsEditing(false);
      }
    }
  };

  const handleCancel = () => {
    if (member) {
      setEditData(member.profile);
      setIsEditing(false);
    }
  };

  if (loading || !member) return null;

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];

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
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5C58A]">
                Profile
              </p>
              <h1 className="mt-3 text-3xl md:text-4xl font-semibold text-white">
                Family Member Profile
              </h1>
              <p className="mt-2 text-sm text-white/70">
                Update your details and keep your branch aligned.
              </p>
            </div>
            {!isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                variant="outline"
                size="sm"
                className="gap-2 border-white/30 text-white hover:bg-white/10"
              >
                <Edit2 size={16} />
                Edit Profile
              </Button>
            )}
          </div>
        </motion.div>

        {/* Profile Overview Card */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card className="mb-8 border-white/10 bg-white/90 shadow-2xl">
            <CardContent className="pt-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div
                    className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br ${memberTypeInfo.color} flex items-center justify-center text-4xl md:text-5xl shadow-xl`}
                  >
                    {memberTypeInfo.icon}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="mb-6">
                    <h2 className="text-2xl md:text-3xl font-semibold text-[#0B1B2B] mb-1">
                      {member.profile.firstName} {member.profile.lastName}
                    </h2>
                    <p className="text-lg text-[#8B5A2B] font-semibold">
                      {memberTypeInfo.label}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-[#3C4A59] mb-1">Joined</p>
                      <p className="font-medium text-[#0B1B2B]">
                        {new Date(member.profile.joinDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#3C4A59] mb-1">Status</p>
                      <div className="flex items-center gap-2">
                        <Shield size={16} className="text-green-500" />
                        <p className="font-medium text-[#0B1B2B] capitalize">
                          {member.profile.status}
                        </p>
                      </div>
                    </div>
                  </div>

                  {member.profile.bio && (
                    <p className="text-[#3C4A59] italic">
                      {member.profile.bio}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >
          {/* Email */}
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Mail size={18} className="text-[#8B5A2B]" />
                  Email Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <input
                    type="email"
                    value={editData.email || ""}
                    onChange={(e) =>
                      setEditData({ ...editData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                  />
                ) : (
                  <p className="text-[#0B1B2B]">{member.profile.email}</p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Phone */}
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Phone size={18} className="text-[#8B5A2B]" />
                  Phone Number
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editData.phone || ""}
                    onChange={(e) =>
                      setEditData({ ...editData, phone: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                  />
                ) : (
                  <p className="text-[#0B1B2B]">{member.profile.phone}</p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Date of Birth */}
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar size={18} className="text-[#8B5A2B]" />
                  Date of Birth
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <input
                    type="date"
                    value={editData.dateOfBirth || ""}
                    onChange={(e) =>
                      setEditData({ ...editData, dateOfBirth: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                  />
                ) : (
                  <p className="text-[#0B1B2B]">
                    {new Date(member.profile.dateOfBirth).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Membership Type */}
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <User size={18} className="text-[#8B5A2B]" />
                  Family Role
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#0B1B2B] capitalize">
                  {member.profile.membershipType}
                </p>
              </CardContent>
            </Card>
          </motion.div>
          {/* Occupation */}
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Shield size={18} className="text-[#8B5A2B]" />
                  Occupation
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.industry || ""}
                    onChange={(e) =>
                      setEditData({ ...editData, industry: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                  />
                ) : (
                  <p className="text-[#0B1B2B]">
                    {member.profile.industry || "Not provided"}
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Location */}
          <motion.div variants={itemVariants}>
            <Card className="border-white/10 bg-white/90 shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <MapPin size={18} className="text-[#8B5A2B]" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={editData.city || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, city: e.target.value })
                      }
                      placeholder="Town"
                      className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                    />
                    <input
                      type="text"
                      value={editData.country || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, country: e.target.value })
                      }
                      placeholder="Country"
                      className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A]"
                    />
                  </div>
                ) : (
                  <p className="text-[#0B1B2B]">
                    {member.profile.city || "Not provided"}
                    {member.profile.country
                      ? `, ${member.profile.country}`
                      : ""}
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Bio */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card className="border-white/10 bg-white/90 shadow-xl">
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <textarea
                  value={editData.bio || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, bio: e.target.value })
                  }
                  placeholder="Share a short family bio..."
                  rows={4}
                  className="w-full px-3 py-2 border border-[#E7DCCF] rounded bg-white text-[#0B1B2B] focus:outline-none focus:ring-2 focus:ring-[#F5C58A] resize-none"
                />
              ) : (
                <p className="text-[#3C4A59]">
                  {member.profile.bio || "No bio added yet."}
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Edit Actions */}
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-wrap gap-3 mt-8 justify-end"
          >
            <Button
              onClick={handleCancel}
              variant="outline"
              size="lg"
              className="gap-2 border-white/30 text-white hover:bg-white/10"
            >
              <X size={18} />
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              size="lg"
              className="gap-2 bg-[#F5C58A] text-[#0B1B2B] hover:opacity-90"
            >
              <Save size={18} />
              Save Changes
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
