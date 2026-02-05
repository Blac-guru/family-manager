"use client";

import { use } from "react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  Users,
  Clock,
  Target,
  Zap,
  MessageCircle,
} from "lucide-react";
import { DETAILED_PERKS } from "@/lib/constants/detailed-perks";
import { MEMBER_TYPE_INFO } from "@/lib/constants/member";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PerkDetailsPage({
  params,
}: {
  params: Promise<{ perkId: string }>;
}) {
  const { perkId } = use(params);
  const { member, loading } = useAuthenticatedMember();
  const [enrolled, setEnrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "overview" | "benefits" | "stories" | "faqs"
  >("overview");

  const perk = DETAILED_PERKS[perkId];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-accent rounded-full animate-pulse mx-auto mb-4" />
          <p className="text-foreground/60">Loading perk details...</p>
        </div>
      </div>
    );
  }

  if (!perk || !member) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/member/perks"
            className="text-accent hover:underline mb-8 flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Back to Perks
          </Link>
          <div className="text-center py-12">
            <p className="text-foreground/60">Perk not found</p>
          </div>
        </div>
      </div>
    );
  }

  const memberTypeInfo = MEMBER_TYPE_INFO[member.profile.membershipType];

  const handleEnroll = () => {
    setEnrolled(true);
    // Here you would typically make an API call to save the enrollment
    // For now, we'll just update the local state
    console.log(`Enrolled in perk: ${perk.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with back button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/member/perks"
            className="text-accent hover:underline mb-6 flex items-center gap-2 inline-block"
          >
            <ArrowLeft size={18} />
            Back to Perks
          </Link>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gradient-to-r ${memberTypeInfo.color} rounded-lg p-8 text-white mb-8`}
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-5xl mb-4">{perk.icon}</div>
              <h1 className="text-4xl font-bold mb-2">{perk.title}</h1>
              <p className="text-white/80 text-lg">{perk.longDescription}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/20">
            <div>
              <p className="text-white/60 text-sm">Timeline</p>
              <p className="text-xl font-semibold">{perk.timeline}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Category</p>
              <p className="text-xl font-semibold capitalize">
                {perk.category}
              </p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Status</p>
              <p className="text-xl font-semibold capitalize">{perk.status}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Enrollment</p>
              <p className="text-xl font-semibold">
                {enrolled ? "Enrolled ✓" : "Not Enrolled"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex gap-2 border-b border-border overflow-x-auto">
            {["overview", "benefits", "stories", "faqs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === tab
                    ? "text-accent border-accent"
                    : "text-foreground/60 border-transparent hover:text-foreground"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content Sections */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* How It Works */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap size={20} className="text-accent" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {perk.howItWorks.map((step, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center h-8 w-8 rounded-full bg-accent text-accent-foreground font-semibold text-sm">
                            {index + 1}
                          </div>
                        </div>
                        <p className="text-foreground pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target size={20} className="text-accent" />
                    Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {perk.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2
                          size={20}
                          className="text-green-500 flex-shrink-0 mt-0.5"
                        />
                        <span className="text-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* What You Will Learn */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen size={20} className="text-accent" />
                    What You Will Learn
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {perk.whatYouWillLearn.map((item, index) => (
                      <div
                        key={index}
                        className="p-4 bg-accent/5 rounded-lg border border-accent/10"
                      >
                        <p className="text-foreground font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Benefits Tab */}
          {activeTab === "benefits" && (
            <Card>
              <CardHeader>
                <CardTitle>Key Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {perk.keyBenefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex gap-4 p-4 border border-border rounded-lg"
                    >
                      <CheckCircle2
                        size={24}
                        className="text-accent flex-shrink-0"
                      />
                      <div>
                        <p className="font-medium text-foreground">{benefit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Success Stories Tab */}
          {activeTab === "stories" && (
            <div className="space-y-6">
              {perk.successStories.map((story, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users size={20} className="text-accent" />
                      {story.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">
                        The Challenge
                      </h4>
                      <p className="text-foreground/80">{story.description}</p>
                    </div>
                    <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                      <h4 className="font-semibold text-green-600 mb-2">
                        The Result
                      </h4>
                      <p className="text-foreground">{story.result}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* FAQs Tab */}
          {activeTab === "faqs" && (
            <div className="space-y-4">
              {perk.faqs.map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MessageCircle size={18} className="text-accent" />
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </motion.div>

        {/* Enrollment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 pt-8 border-t border-border"
        >
          <Card className="bg-gradient-to-br from-accent/5 to-background border-accent/20">
            <CardHeader>
              <CardTitle>Ready to Get Started?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Next Steps:</h4>
                <ol className="space-y-2">
                  {perk.nextSteps.map((step, index) => (
                    <li key={index} className="flex gap-3 text-foreground/80">
                      <span className="font-semibold text-accent">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-4 border-t border-border flex gap-4">
                {!enrolled ? (
                  <button
                    onClick={handleEnroll}
                    className="flex-1 bg-accent text-accent-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Enroll Now
                  </button>
                ) : (
                  <div className="flex-1 bg-green-500/10 border border-green-500/30 text-green-600 py-3 rounded-lg font-semibold text-center">
                    ✓ Successfully Enrolled
                  </div>
                )}
                <a
                  href="/member/perks"
                  className="flex-1 bg-foreground/10 text-foreground py-3 rounded-lg font-semibold hover:bg-foreground/20 transition-colors text-center"
                >
                  Back to Resources
                </a>
              </div>

              <p className="text-sm text-foreground/60">
                Questions? Contact our member support team at
                support@family-management.app or call 1-800-FAMILY
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
