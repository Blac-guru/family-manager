"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Loader2, MessageCircle } from "lucide-react";
import { useAuthenticatedMember } from "@/hooks/use-authenticated-member";
import {
  getMessages,
  sendMessage,
  markMessagesAsRead,
  getConversations,
} from "@/lib/services/chat";
import { ChatMessage, Conversation } from "@/lib/types/member";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function ConversationPage() {
  const router = useRouter();
  const params = useParams();
  const conversationId = params.conversationId as string;
  const { member: currentMember } = useAuthenticatedMember();

  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [userAtBottom, setUserAtBottom] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  // Track whether the user is near the bottom so we do not force scroll while reading
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const distanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      setUserAtBottom(distanceFromBottom < 120);
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll on load and when new messages arrive
  useEffect(() => {
    if (!messages.length) return;

    if (isInitialLoad) {
      scrollToBottom("auto");
      setIsInitialLoad(false);
      return;
    }

    const lastMessage = messages[messages.length - 1];
    const sentByCurrentUser =
      lastMessage.senderId === currentMember?.profile.id;

    if (userAtBottom || sentByCurrentUser) {
      scrollToBottom();
    }
  }, [messages, userAtBottom, currentMember, isInitialLoad]);

  // Load conversation and messages
  useEffect(() => {
    if (!currentMember || !conversationId) return;

    const loadData = async () => {
      setLoading(true);
      try {
        // Load conversation details
        const conversations = await getConversations(currentMember.profile.id);
        const currentConvo = conversations.find((c) => c.id === conversationId);
        if (currentConvo) {
          setConversation(currentConvo);
        }

        // Load messages
        const msgs = await getMessages(conversationId);
        setMessages(msgs);

        // Mark messages as read
        await markMessagesAsRead(conversationId, currentMember.profile.id);
      } catch (error) {
        console.error("Error loading conversation:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Poll for new messages every 3 seconds
    const interval = setInterval(async () => {
      try {
        const msgs = await getMessages(conversationId);
        setMessages(msgs);
        await markMessagesAsRead(conversationId, currentMember.profile.id);
      } catch (error) {
        console.error("Error polling messages:", error);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [currentMember, conversationId]);

  const handleSend = async () => {
    if (!currentMember || !newMessage.trim() || sending) return;

    setSending(true);
    try {
      const message = await sendMessage(
        conversationId,
        currentMember.profile.id,
        `${currentMember.profile.firstName} ${currentMember.profile.lastName}`,
        currentMember.profile.profilePicture,
        newMessage.trim()
      );

      if (message) {
        setMessages((prev) => [...prev, message]);
        setNewMessage("");
        scrollToBottom();
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!currentMember) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  const otherParticipant = conversation?.participants.find(
    (p) => p.id !== currentMember.profile.id
  );

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatMessageDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  };

  // Group messages by date
  const groupedMessages = messages.reduce((groups, message) => {
    const date = formatMessageDate(message.timestamp);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {} as Record<string, ChatMessage[]>);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/member/chat")}
            className="hover:bg-accent/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          {loading || !otherParticipant ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
              <div className="space-y-2">
                <div className="w-32 h-4 bg-muted animate-pulse rounded" />
                <div className="w-20 h-3 bg-muted animate-pulse rounded" />
              </div>
            </div>
          ) : (
            <>
              <Avatar className="w-10 h-10 border-2 border-accent/20">
                <AvatarImage
                  src={
                    otherParticipant.profilePicture ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      otherParticipant.name
                    )}&background=0ea5e9&color=fff`
                  }
                  alt={otherParticipant.name}
                />
                <AvatarFallback className="bg-accent/10 text-accent">
                  {getInitials(otherParticipant.name)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h2 className="font-semibold text-lg">
                  {otherParticipant.name}
                </h2>
                {otherParticipant.industry && (
                  <Badge variant="secondary" className="text-xs">
                    {otherParticipant.industry}
                  </Badge>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-4 py-6"
      >
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-16">
              <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
              <p className="text-muted-foreground">
                Start the conversation with {otherParticipant?.name}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedMessages).map(([date, dateMessages]) => (
                <div key={date}>
                  <div className="flex items-center justify-center mb-4">
                    <Badge variant="secondary" className="text-xs">
                      {date}
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <AnimatePresence>
                      {dateMessages.map((message, index) => {
                        const isCurrentUser =
                          message.senderId === currentMember.profile.id;
                        const showAvatar =
                          index === 0 ||
                          dateMessages[index - 1].senderId !== message.senderId;

                        return (
                          <motion.div
                            key={`${message.id}-${index}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`flex gap-2 ${
                              isCurrentUser ? "justify-end" : "justify-start"
                            }`}
                          >
                            {!isCurrentUser && (
                              <div className="w-8 h-8 flex-shrink-0">
                                {showAvatar && (
                                  <Avatar className="w-8 h-8">
                                    <AvatarImage
                                      src={
                                        message.senderProfilePicture ||
                                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                          message.senderName
                                        )}&background=0ea5e9&color=fff`
                                      }
                                      alt={message.senderName}
                                    />
                                    <AvatarFallback className="bg-accent/10 text-accent text-xs">
                                      {getInitials(message.senderName)}
                                    </AvatarFallback>
                                  </Avatar>
                                )}
                              </div>
                            )}

                            <div
                              className={`flex flex-col ${
                                isCurrentUser ? "items-end" : "items-start"
                              } max-w-[70%]`}
                            >
                              <Card
                                className={`px-4 py-2 border ${
                                  isCurrentUser
                                    ? "bg-accent text-accent-foreground border-transparent shadow-sm"
                                    : "bg-card text-foreground border-border shadow-sm"
                                }`}
                              >
                                <p className="text-sm whitespace-pre-wrap break-words">
                                  {message.content}
                                </p>
                              </Card>
                              <span className="text-xs text-muted-foreground mt-1 px-1">
                                {formatMessageTime(message.timestamp)}
                              </span>
                            </div>

                            {isCurrentUser && (
                              <div className="w-8 h-8 flex-shrink-0" />
                            )}
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border px-4 py-4 sticky bottom-0">
        <div className="max-w-6xl mx-auto flex items-end gap-2">
          <Input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={sending}
            className="flex-1 min-h-[44px] resize-none bg-background text-foreground placeholder:text-muted-foreground border-border"
          />
          <Button
            onClick={handleSend}
            disabled={!newMessage.trim() || sending}
            className="bg-accent hover:bg-accent/90 text-accent-foreground h-[44px] px-6"
          >
            {sending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
