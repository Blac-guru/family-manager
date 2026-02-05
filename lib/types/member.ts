// Member types and interfaces for Firestore

export type MembershipType = "men" | "women" | "children" | "organizations";
export type MemberStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "active"
  | "inactive";

export interface MemberProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  membershipType: MembershipType;
  status: MemberStatus;
  joinDate: string;
  profilePicture?: string;
  bio?: string;
  industry?: string;
  country?: string;
  city?: string;
}

export interface Contribution {
  id: string;
  memberId: string;
  type: "membership_fee" | "donation" | "event_fee" | "insurance";
  amount: number;
  currency: string;
  date: string;
  description: string;
  status: "pending" | "completed" | "failed";
  dueDate?: string;
}

export interface InsuranceCover {
  id: string;
  name: string;
  type: "health" | "life" | "business" | "disability" | "wellness";
  coverage: string;
  limit: number;
  premium: number;
  status: "active" | "inactive" | "pending";
  startDate: string;
  endDate?: string;
  benefits: string[];
}

export interface MemberInsurance {
  memberId: string;
  covers: InsuranceCover[];
  totalPremium: number;
  renewalDate: string;
}

export interface Perk {
  id: string;
  title: string;
  description: string;
  icon: string;
  category:
    | "events"
    | "mentorship"
    | "resources"
    | "networking"
    | "financial"
    | "learning";
  memberTypes: MembershipType[];
  status: "available" | "coming_soon";
  detailedDescription?: string;
  benefits?: string[];
  howToAccess?: string;
  duration?: string;
  requirements?: string[];
  maxParticipants?: number;
  currentParticipants?: number;
}

export interface PerkEnrollment {
  id: string;
  memberId: string;
  perkId: string;
  enrolledDate: string;
  status: "enrolled" | "in-progress" | "completed" | "cancelled";
  progress?: number;
  completionDate?: string;
  notes?: string;
}

export interface Responsibility {
  id: string;
  title: string;
  description: string;
  frequency: "monthly" | "quarterly" | "annually" | "ongoing";
  dueDate?: string;
  completed: boolean;
  memberTypes: MembershipType[];
}

export interface Member {
  profile: MemberProfile;
  contributions: Contribution[];
  insurance: MemberInsurance;
  perks: Perk[];
  responsibilities: Responsibility[];
}

export interface MemberDirectoryEntry {
  profile: MemberProfile;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderProfilePicture?: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: {
    id: string;
    name: string;
    profilePicture?: string;
    industry?: string;
  }[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}
