"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MessageCircle, Search, Loader2, Sparkles } from "lucide-react";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";
import { getConversations } from "@/lib/services/chat";
import { Conversation } from "@/lib/types/member";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function ChatPage() {
  const router = useRouter();
  const { member: currentMember } = useAuthenticatedMember();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!currentMember) return;

    const loadConversations = async () => {
      setLoading(true);
      try {
        const convos = await getConversations(currentMember.profile.id);
        setConversations(convos);
      } catch (error) {
        console.error("Error loading conversations:", error);
      } finally {
        setLoading(false);
      }
    };

    loadConversations();
  }, [currentMember]);

  if (!currentMember) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  const filteredConversations = conversations.filter((convo) => {
    const otherParticipant = convo.participants.find(
      (p) => p.id !== currentMember.profile.id,
    );
    if (!otherParticipant) return false;

    const searchLower = search.toLowerCase();
    return otherParticipant.name.toLowerCase().includes(searchLower);
  });

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (diffInHours < 168) {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  return (
    <div className="member-gradient min-h-screen">
      {/* Hero Section */}
      <div className="px-6 pt-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#1F2A3A] via-[#243547] to-[#1C2F44] text-white p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle className="w-10 h-10" />
              <h1 className="text-4xl font-bold">Family Chat</h1>
            </div>
            <p className="text-white/80 text-lg">Connect with family members</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-white/15 text-white border-white/30"
              >
                {conversations.length} conversation
                {conversations.length !== 1 ? "s" : ""}
              </Badge>
              {currentMember.profile.industry && (
                <Badge
                  variant="secondary"
                  className="bg-white/15 text-white border-white/30"
                >
                  Occupation: {currentMember.profile.industry}
                </Badge>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-4 mb-6 border-white/10 bg-white/90 shadow-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3C4A59]" />
              <Input
                type="text"
                placeholder="Search chats..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-white text-[#0B1B2B] placeholder:text-[#3C4A59] border-[#E7DCCF]"
              />
            </div>
          </Card>
        </motion.div>

        {/* Conversations List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : filteredConversations.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center py-16"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-white/40" />
            <h3 className="text-xl font-semibold mb-2 text-white">
              {search ? "No conversations found" : "No messages yet"}
            </h3>
            <p className="text-white/70 mb-6">
              {search
                ? "Try adjusting your search"
                : "Start a conversation with family members from the Members page"}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {filteredConversations.map((convo, index) => {
              const otherParticipant = convo.participants.find(
                (p) => p.id !== currentMember.profile.id,
              );
              if (!otherParticipant) return null;

              const initials = otherParticipant.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase();

              return (
                <motion.div
                  key={convo.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="p-4 border-white/10 bg-white/90 hover:shadow-2xl transition-all cursor-pointer hover:border-[#F5C58A]/60"
                    onClick={() => router.push(`/member/chat/${convo.id}`)}
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-14 h-14 border-2 border-[#F5C58A]/30">
                        <AvatarImage
                          src={
                            otherParticipant.profilePicture ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              otherParticipant.name,
                            )}&background=0ea5e9&color=fff`
                          }
                          alt={otherParticipant.name}
                        />
                        <AvatarFallback className="bg-[#F5C58A]/20 text-[#8B5A2B]">
                          {initials}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-lg truncate text-[#0B1B2B]">
                            {otherParticipant.name}
                          </h3>
                          {convo.lastMessage && (
                            <span className="text-xs text-[#3C4A59] whitespace-nowrap">
                              {formatTimestamp(convo.lastMessage.timestamp)}
                            </span>
                          )}
                        </div>

                        {otherParticipant.industry && (
                          <Badge
                            variant="secondary"
                            className="mb-2 text-xs bg-[#F5C58A]/20 text-[#8B5A2B]"
                          >
                            {otherParticipant.industry}
                          </Badge>
                        )}

                        {convo.lastMessage ? (
                          <p className="text-sm text-[#3C4A59] truncate">
                            {convo.lastMessage.senderId ===
                              currentMember.profile.id && "You: "}
                            {convo.lastMessage.content}
                          </p>
                        ) : (
                          <p className="text-sm text-[#3C4A59] italic">
                            No messages yet
                          </p>
                        )}
                      </div>

                      {convo.unreadCount > 0 && (
                        <Badge className="bg-[#0B1B2B] text-white">
                          {convo.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
