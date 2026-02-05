import { getFirestoreClient } from "./firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit as firestoreLimit,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { ChatMessage, Conversation, MemberProfile } from "../types/member";
import { getMemberData } from "./firestore";

// Helper to check if two members can chat (same industry)
export function canMembersChat(
  member1: MemberProfile,
  member2: MemberProfile
): boolean {
  if (!member1.industry || !member2.industry) return false;
  return member1.industry.toLowerCase() === member2.industry.toLowerCase();
}

// Mock conversations for development
const mockConversations: Conversation[] = [];

// Mock messages for development
const mockMessages: { [conversationId: string]: ChatMessage[] } = {};

const toIsoString = (
  value: string | Timestamp | undefined
): string | undefined => {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (value instanceof Timestamp) return value.toDate().toISOString();
  return undefined;
};

// Fetch all conversations for a member
export async function getConversations(
  memberId: string
): Promise<Conversation[]> {
  try {
    const db = getFirestoreClient();
    if (!db)
      return mockConversations.filter((c) =>
        c.participants.some((p) => p.id === memberId)
      );

    const conversationsRef = collection(db, "conversations");
    const q = query(
      conversationsRef,
      where("participantIds", "array-contains", memberId),
      orderBy("updatedAt", "desc")
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data() as any;
      const lastMessage = data.lastMessage
        ? {
            ...data.lastMessage,
            timestamp:
              toIsoString(data.lastMessage.timestamp) ||
              new Date().toISOString(),
          }
        : undefined;

      return {
        id: doc.id,
        ...data,
        lastMessage,
        createdAt: toIsoString(data.createdAt) || new Date().toISOString(),
        updatedAt: toIsoString(data.updatedAt) || new Date().toISOString(),
      } as Conversation;
    });
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return mockConversations.filter((c) =>
      c.participants.some((p) => p.id === memberId)
    );
  }
}

// Fetch messages for a conversation
export async function getMessages(
  conversationId: string,
  limitCount = 50
): Promise<ChatMessage[]> {
  try {
    const db = getFirestoreClient();
    if (!db) return mockMessages[conversationId] || [];

    const messagesRef = collection(
      db,
      `conversations/${conversationId}/messages`
    );
    const q = query(
      messagesRef,
      orderBy("timestamp", "desc"),
      firestoreLimit(limitCount)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((doc) => {
        const data = doc.data() as ChatMessage;
        return {
          ...data,
          id: doc.id,
          timestamp:
            toIsoString((data as any).timestamp) || new Date().toISOString(),
        } as ChatMessage;
      })
      .reverse(); // Show oldest first
  } catch (error) {
    console.error("Error fetching messages:", error);
    return mockMessages[conversationId] || [];
  }
}

// Send a message
export async function sendMessage(
  conversationId: string,
  senderId: string,
  senderName: string,
  senderProfilePicture: string | undefined,
  content: string
): Promise<ChatMessage | null> {
  try {
    const db = getFirestoreClient();

    const message: Omit<ChatMessage, "id"> = {
      conversationId,
      senderId,
      senderName,
      senderProfilePicture,
      content,
      timestamp: new Date().toISOString(),
      read: false,
    };

    if (!db) {
      // Mock implementation
      const messageWithId: ChatMessage = {
        ...message,
        id: `msg-${Date.now()}`,
      };

      if (!mockMessages[conversationId]) {
        mockMessages[conversationId] = [];
      }
      mockMessages[conversationId].push(messageWithId);

      return messageWithId;
    }

    const messagesRef = collection(
      db,
      `conversations/${conversationId}/messages`
    );
    const docRef = await addDoc(messagesRef, {
      ...message,
      timestamp: serverTimestamp(),
    });

    // Update conversation's lastMessage and updatedAt
    const conversationRef = doc(db, "conversations", conversationId);
    await updateDoc(conversationRef, {
      lastMessage: message,
      updatedAt: serverTimestamp(),
    });

    return {
      ...message,
      id: docRef.id,
    };
  } catch (error) {
    console.error("Error sending message:", error);
    return null;
  }
}

// Create or get existing conversation between two members
export async function getOrCreateConversation(
  member1Id: string,
  member2Id: string
): Promise<Conversation | null> {
  try {
    // Fetch both member profiles
    const member1Data = await getMemberData(member1Id);
    const member2Data = await getMemberData(member2Id);

    if (!member1Data || !member2Data) {
      throw new Error("One or both members not found");
    }

    // Check if they can chat (same industry)
    if (!canMembersChat(member1Data.profile, member2Data.profile)) {
      throw new Error(
        `You can only chat with members in the ${member1Data.profile.industry} industry`
      );
    }

    const db = getFirestoreClient();

    if (!db) {
      // Mock implementation
      const existingConversation = mockConversations.find(
        (c) =>
          c.participants.some((p) => p.id === member1Id) &&
          c.participants.some((p) => p.id === member2Id)
      );

      if (existingConversation) {
        return existingConversation;
      }

      const newConversation: Conversation = {
        id: `conv-${Date.now()}`,
        participants: [
          {
            id: member1Data.profile.id,
            name: `${member1Data.profile.firstName} ${member1Data.profile.lastName}`,
            profilePicture: member1Data.profile.profilePicture,
            industry: member1Data.profile.industry,
          },
          {
            id: member2Data.profile.id,
            name: `${member2Data.profile.firstName} ${member2Data.profile.lastName}`,
            profilePicture: member2Data.profile.profilePicture,
            industry: member2Data.profile.industry,
          },
        ],
        unreadCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      mockConversations.push(newConversation);
      mockMessages[newConversation.id] = [];

      return newConversation;
    }

    // Check if conversation already exists
    const conversationsRef = collection(db, "conversations");
    const q = query(
      conversationsRef,
      where("participantIds", "array-contains", member1Id)
    );

    const snapshot = await getDocs(q);
    const existingConversation = snapshot.docs.find((doc) => {
      const data = doc.data();
      return data.participantIds.includes(member2Id);
    });

    if (existingConversation) {
      return {
        id: existingConversation.id,
        ...existingConversation.data(),
      } as Conversation;
    }

    // Create new conversation
    const newConversation = {
      participantIds: [member1Id, member2Id],
      participants: [
        {
          id: member1Data.profile.id,
          name: `${member1Data.profile.firstName} ${member1Data.profile.lastName}`,
          profilePicture: member1Data.profile.profilePicture,
          industry: member1Data.profile.industry,
        },
        {
          id: member2Data.profile.id,
          name: `${member2Data.profile.firstName} ${member2Data.profile.lastName}`,
          profilePicture: member2Data.profile.profilePicture,
          industry: member2Data.profile.industry,
        },
      ],
      unreadCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(conversationsRef, newConversation);

    return {
      id: docRef.id,
      ...newConversation,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Conversation;
  } catch (error) {
    console.error("Error creating/fetching conversation:", error);
    return null;
  }
}

// Mark messages as read
export async function markMessagesAsRead(
  conversationId: string,
  userId: string
): Promise<void> {
  try {
    const db = getFirestoreClient();

    if (!db) {
      // Mock implementation
      if (mockMessages[conversationId]) {
        mockMessages[conversationId] = mockMessages[conversationId].map((msg) =>
          msg.senderId !== userId ? { ...msg, read: true } : msg
        );
      }
      return;
    }

    const messagesRef = collection(
      db,
      `conversations/${conversationId}/messages`
    );
    const q = query(
      messagesRef,
      where("senderId", "!=", userId),
      where("read", "==", false)
    );

    const snapshot = await getDocs(q);
    const updatePromises = snapshot.docs.map((doc) =>
      updateDoc(doc.ref, { read: true })
    );

    await Promise.all(updatePromises);
  } catch (error) {
    console.error("Error marking messages as read:", error);
  }
}
