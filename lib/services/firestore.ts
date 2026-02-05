// Firestore service functions for member data
// This is a mock implementation that simulates Firestore API
// We'll replace this with actual Firebase/Firestore integration later

import {
  Member,
  MemberDirectoryEntry,
  MemberProfile,
  MemberStatus,
  MembershipType,
} from "@/lib/types/member";
import {
  MEMBER_PERKS,
  MEMBER_RESPONSIBILITIES,
  INSURANCE_COVERS,
} from "@/lib/constants/member";
import { getFirestoreClient } from "@/lib/services/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
  setDoc,
} from "firebase/firestore";
// Note: firebase-admin should only be imported in API routes/server components
// import { getAdminFirestore } from "@/lib/services/firebase-admin";

// Mock member data - in production, this would come from Firestore
export const mockMembers: Record<string, Member> = {
  "demo-user-1": {
    profile: {
      id: "demo-user-1",
      email: "james.thompson@example.com",
      firstName: "James",
      lastName: "Thompson",
      phone: "+1 (555) 123-4567",
      dateOfBirth: "1985-03-15",
      membershipType: "men",
      status: "active",
      joinDate: "2023-06-10",
      industry: "Technology",
      country: "USA",
      city: "New York",
      profilePicture:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
      bio: "CEO of Thompson Innovations, passionate about mentoring the next generation of leaders.",
    },
    contributions: [
      {
        id: "contrib-1",
        memberId: "demo-user-1",
        type: "membership_fee",
        amount: 2500,
        currency: "USD",
        date: "2024-01-15",
        description: "Annual Family Dues - 2024",
        status: "completed",
        dueDate: "2024-12-31",
      },
      {
        id: "contrib-2",
        memberId: "demo-user-1",
        type: "insurance",
        amount: 600,
        currency: "USD",
        date: "2024-01-20",
        description: "Annual Insurance Premium",
        status: "completed",
      },
      {
        id: "contrib-3",
        memberId: "demo-user-1",
        type: "donation",
        amount: 1000,
        currency: "USD",
        date: "2024-06-10",
        description: "Donation to Family Initiatives",
        status: "completed",
      },
    ],
    insurance: {
      memberId: "demo-user-1",
      covers: [
        {
          id: "men-health",
          name: "Business Owner Health Coverage",
          type: "health",
          coverage: "Comprehensive health insurance for business owners",
          limit: 500000,
          premium: 250,
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-12-31",
          benefits: [
            "Doctor visits",
            "Hospital care",
            "Medication coverage",
            "Dental care",
          ],
        },
        {
          id: "men-life",
          name: "Business Life Insurance",
          type: "life",
          coverage: "Life insurance for business continuity",
          limit: 1000000,
          premium: 150,
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-12-31",
          benefits: [
            "Business continuity fund",
            "Family protection",
            "Loan coverage",
          ],
        },
        {
          id: "men-business",
          name: "Business Liability",
          type: "business",
          coverage: "Professional liability and business protection",
          limit: 2000000,
          premium: 200,
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-12-31",
          benefits: [
            "General liability",
            "Professional indemnity",
            "Cyber coverage",
          ],
        },
      ],
      totalPremium: 600,
      renewalDate: "2024-12-31",
    },
    perks: MEMBER_PERKS.men,
    responsibilities: MEMBER_RESPONSIBILITIES.men,
  },
  "demo-user-2": {
    profile: {
      id: "demo-user-2",
      email: "sophia.patel@example.com",
      firstName: "Sophia",
      lastName: "Patel",
      phone: "+1 (555) 987-6543",
      dateOfBirth: "1988-07-22",
      membershipType: "women",
      status: "active",
      joinDate: "2023-08-05",
      industry: "Finance",
      country: "USA",
      city: "San Francisco",
      profilePicture:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces",
      bio: "Investment Director at Global Fund, dedicated to empowering women in finance.",
    },
    contributions: [
      {
        id: "contrib-w1",
        memberId: "demo-user-2",
        type: "membership_fee",
        amount: 2500,
        currency: "USD",
        date: "2024-01-10",
        description: "Annual Family Dues - 2024",
        status: "completed",
      },
      {
        id: "contrib-w2",
        memberId: "demo-user-2",
        type: "insurance",
        amount: 620,
        currency: "USD",
        date: "2024-01-15",
        description: "Annual Insurance Premium",
        status: "completed",
      },
    ],
    insurance: {
      memberId: "demo-user-2",
      covers: [
        {
          id: "women-health",
          name: "Executive Health Coverage",
          type: "health",
          coverage: "Premium health insurance with wellness programs",
          limit: 500000,
          premium: 300,
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-12-31",
          benefits: [
            "Preventive care",
            "Wellness programs",
            "Mental health",
            "Maternity coverage",
          ],
        },
        {
          id: "women-life",
          name: "Wealth Protection",
          type: "life",
          coverage: "Life insurance with investment component",
          limit: 1000000,
          premium: 200,
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-12-31",
          benefits: [
            "Family protection",
            "Investment growth",
            "Legacy planning",
          ],
        },
      ],
      totalPremium: 620,
      renewalDate: "2024-12-31",
    },
    perks: MEMBER_PERKS.women,
    responsibilities: MEMBER_RESPONSIBILITIES.women,
  },
};

// Directory fallback data (used if Firestore is not available)
export const directoryMembers: MemberDirectoryEntry[] = [
  {
    profile: {
      id: "men-101",
      email: "ethan.cole@example.com",
      firstName: "Ethan",
      lastName: "Cole",
      phone: "+1 (512) 555-1010",
      dateOfBirth: "1987-02-11",
      membershipType: "men",
      status: "active",
      joinDate: "2024-02-15",
      industry: "Technology",
      country: "USA",
      city: "Austin",
      profilePicture:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces",
      bio: "VP of Engineering building AI-enabled platforms for enterprise.",
    },
  },
  {
    profile: {
      id: "men-102",
      email: "malik.okafor@example.com",
      firstName: "Malik",
      lastName: "Okafor",
      phone: "+234 803 000 1102",
      dateOfBirth: "1983-06-21",
      membershipType: "men",
      status: "active",
      joinDate: "2024-03-02",
      industry: "Finance",
      country: "Nigeria",
      city: "Lagos",
      profilePicture:
        "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop&crop=faces",
      bio: "Partner at a growth fund backing West African scale-ups.",
    },
  },
  {
    profile: {
      id: "men-103",
      email: "hiro.tanaka@example.com",
      firstName: "Hiro",
      lastName: "Tanaka",
      phone: "+81 90 1234 5678",
      dateOfBirth: "1979-11-30",
      membershipType: "men",
      status: "approved",
      joinDate: "2024-01-18",
      industry: "Manufacturing",
      country: "Japan",
      city: "Osaka",
      profilePicture:
        "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop&crop=faces",
      bio: "COO optimizing lean operations across APAC plants.",
    },
  },
  {
    profile: {
      id: "men-104",
      email: "lucas.moretti@example.com",
      firstName: "Lucas",
      lastName: "Moretti",
      phone: "+55 11 98888-1234",
      dateOfBirth: "1986-08-09",
      membershipType: "men",
      status: "active",
      joinDate: "2024-04-05",
      industry: "Logistics",
      country: "Brazil",
      city: "Sao Paulo",
      profilePicture:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
      bio: "Founder scaling a smart logistics network in LATAM.",
    },
  },
  {
    profile: {
      id: "men-105",
      email: "omar.haddad@example.com",
      firstName: "Omar",
      lastName: "Haddad",
      phone: "+971 50 555 0105",
      dateOfBirth: "1982-04-27",
      membershipType: "men",
      status: "active",
      joinDate: "2024-05-12",
      industry: "Energy",
      country: "UAE",
      city: "Dubai",
      profilePicture:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces",
      bio: "Energy transition advisor focused on renewables and storage.",
    },
  },
  {
    profile: {
      id: "men-106",
      email: "rafael.costa@example.com",
      firstName: "Rafael",
      lastName: "Costa",
      phone: "+351 912 000 106",
      dateOfBirth: "1990-05-19",
      membershipType: "men",
      status: "active",
      joinDate: "2024-02-28",
      industry: "Hospitality",
      country: "Portugal",
      city: "Lisbon",
      profilePicture:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=faces",
      bio: "GM modernizing boutique hotels with tech-enabled guest journeys.",
    },
  },
  {
    profile: {
      id: "men-107",
      email: "daniel.mwangi@example.com",
      firstName: "Daniel",
      lastName: "Mwangi",
      phone: "+254 712 555 0107",
      dateOfBirth: "1985-09-14",
      membershipType: "men",
      status: "active",
      joinDate: "2024-06-03",
      industry: "Agribusiness",
      country: "Kenya",
      city: "Nairobi",
      profilePicture:
        "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?w=400&h=400&fit=crop&crop=faces",
      bio: "CEO digitizing supply chains for smallholder farmers.",
    },
  },
  {
    profile: {
      id: "men-108",
      email: "victor.rossi@example.com",
      firstName: "Victor",
      lastName: "Rossi",
      phone: "+39 340 111 0108",
      dateOfBirth: "1981-03-08",
      membershipType: "men",
      status: "active",
      joinDate: "2024-01-30",
      industry: "Real Estate",
      country: "Italy",
      city: "Milan",
      profilePicture:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces",
      bio: "Developer focused on sustainable mixed-use projects.",
    },
  },
  {
    profile: {
      id: "men-109",
      email: "liam.oconnor@example.com",
      firstName: "Liam",
      lastName: "O'Connor",
      phone: "+353 86 555 0109",
      dateOfBirth: "1984-12-02",
      membershipType: "men",
      status: "active",
      joinDate: "2024-03-22",
      industry: "Healthcare",
      country: "Ireland",
      city: "Dublin",
      profilePicture:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces",
      bio: "Founder of a digital health platform improving care access.",
    },
  },
  {
    profile: {
      id: "men-110",
      email: "arjun.mehta@example.com",
      firstName: "Arjun",
      lastName: "Mehta",
      phone: "+91 98765 0110",
      dateOfBirth: "1989-07-16",
      membershipType: "men",
      status: "active",
      joinDate: "2024-04-18",
      industry: "Consulting",
      country: "India",
      city: "Bangalore",
      profilePicture:
        "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=400&fit=crop&crop=faces",
      bio: "Strategy consultant helping founders scale to new markets.",
    },
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchMemberFromFirestore(
  userId: string,
): Promise<Member | null> {
  const db = getFirestoreClient();
  if (!db) return null;

  try {
    const snapshot = await getDoc(doc(db, "members", userId));
    if (!snapshot.exists()) return null;
    const data = snapshot.data() as Member;
    return data || null;
  } catch (error) {
    console.error("Failed to fetch member from Firestore", error);
    return null;
  }
}

async function fetchMemberByEmailFromFirestore(
  email: string,
): Promise<Member | null> {
  const db = getFirestoreClient();
  if (!db) return null;

  try {
    const membersRef = collection(db, "members");
    const q = query(membersRef, where("profile.email", "==", email), limit(1));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const docSnap = snapshot.docs[0];
    return (docSnap.data() as Member) || null;
  } catch (error) {
    console.error("Failed to fetch member by email from Firestore", error);
    return null;
  }
}

async function fetchDirectoryFromFirestore(): Promise<
  MemberDirectoryEntry[] | null
> {
  const db = getFirestoreClient();
  if (!db) return null;

  try {
    const snapshot = await getDocs(collection(db, "members"));
    if (snapshot.empty) return null;

    const entries: MemberDirectoryEntry[] = snapshot.docs
      .map((d) => {
        const data = d.data() as Member | MemberDirectoryEntry | undefined;
        if (!data) return null;
        if ((data as Member).profile) {
          const profile = (data as Member).profile;
          return { profile: { ...profile, id: profile.id || d.id } };
        }
        const asProfile = data as unknown as MemberProfile;
        if (asProfile && asProfile.email) {
          return { profile: { ...asProfile, id: asProfile.id || d.id } };
        }
        return null;
      })
      .filter(Boolean) as MemberDirectoryEntry[];

    return entries.length ? entries : null;
  } catch (error) {
    console.error("Failed to fetch directory from Firestore", error);
    return null;
  }
}

// Auth Functions
export async function getCurrentUser(): Promise<MemberProfile | null> {
  // In production, this would check Firebase Auth
  // For now, return mock user
  return mockMembers["demo-user-1"].profile;
}

// Member Data Functions
export async function getMemberData(userId: string): Promise<Member | null> {
  await delay(300);

  const firestoreMember = await fetchMemberFromFirestore(userId);
  if (firestoreMember) return firestoreMember;

  if (mockMembers[userId]) {
    return mockMembers[userId];
  }

  return mockMembers["demo-user-1"] || null;
}

export async function getMemberProfile(
  userId: string,
): Promise<MemberProfile | null> {
  const member = await getMemberData(userId);
  return member?.profile || null;
}

export async function updateMemberProfile(
  userId: string,
  updates: Partial<MemberProfile>,
): Promise<MemberProfile | null> {
  if (mockMembers[userId]) {
    mockMembers[userId].profile = {
      ...mockMembers[userId].profile,
      ...updates,
    };
    return mockMembers[userId].profile;
  }
  return null;
}

export async function getMemberContributions(userId: string) {
  const member = await getMemberData(userId);
  return member?.contributions || [];
}

export async function getMemberInsurance(userId: string) {
  const member = await getMemberData(userId);
  return member?.insurance || null;
}

export async function getMemberPerks(userId: string) {
  const member = await getMemberData(userId);
  return member?.perks || [];
}

export async function getMemberResponsibilities(userId: string) {
  const member = await getMemberData(userId);
  return member?.responsibilities || [];
}

export async function updateResponsibilityStatus(
  userId: string,
  responsibilityId: string,
  completed: boolean,
) {
  const member = await getMemberData(userId);
  if (member) {
    const responsibility = member.responsibilities.find(
      (r) => r.id === responsibilityId,
    );
    if (responsibility) {
      responsibility.completed = completed;
    }
  }
  return null;
}

export async function getMemberDirectory(): Promise<MemberDirectoryEntry[]> {
  const firestoreDirectory = await fetchDirectoryFromFirestore();
  if (firestoreDirectory && firestoreDirectory.length) {
    return firestoreDirectory;
  }
  return directoryMembers;
}

// Note: seedMembersToFirestore has been moved to firestore-server.ts
// to avoid bundling firebase-admin in client code

// Authentication check
export function isUserLoggedIn(): boolean {
  // In production, check Firebase Auth state
  // For now, always return true since we're building UI for logged-in users
  return true;
}

// Get default member for demo (for when no user is logged in)
export function getDefaultMember(): Member {
  return mockMembers["demo-user-1"];
}
// Get member by email
export async function getMemberByEmail(email: string): Promise<Member | null> {
  await delay(200);

  const firestoreMember = await fetchMemberByEmailFromFirestore(email);
  if (firestoreMember) return firestoreMember;

  for (const member of Object.values(mockMembers)) {
    if (member.profile.email === email) {
      return member;
    }
  }

  return null;
}
