// Mock authentication service
// In production, this would use Firebase Authentication or another auth provider

import { Member } from "@/lib/types/member";
import { getMemberByEmail } from "./firestore";

// Mock credentials for demo users
const DEMO_CREDENTIALS = [
  {
    email: "james.thompson@example.com",
    password: "family123", // Password for James
  },
  {
    email: "sophia.patel@example.com",
    password: "family123", // Password for Sophia
  },
];

export async function authenticateUser(
  email: string,
  password: string,
): Promise<{ success: boolean; member?: Member; error?: string }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const credentials = DEMO_CREDENTIALS.find((cred) => cred.email === email);

  if (!credentials) {
    return {
      success: false,
      error: "Email not found. Please check your email address.",
    };
  }

  if (credentials.password !== password) {
    return {
      success: false,
      error: "Incorrect password. Please try again.",
    };
  }

  // Fetch the correct member based on email
  const member = await getMemberByEmail(email);

  if (!member) {
    return {
      success: false,
      error: "Member data not found. Please try again.",
    };
  }

  // Store auth token in sessionStorage/localStorage
  if (typeof window !== "undefined") {
    const token = btoa(`${email}:${Date.now()}`); // Simple token generation
    sessionStorage.setItem("memberAuthToken", token);
    sessionStorage.setItem("memberEmail", email);
    sessionStorage.setItem("memberId", member.profile.id);
  }

  return {
    success: true,
    member,
  };
}

export function logoutUser() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("memberAuthToken");
    sessionStorage.removeItem("memberEmail");
    sessionStorage.removeItem("memberId");
  }
}

export function isUserAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return !!sessionStorage.getItem("memberAuthToken");
}

export function getAuthenticatedEmail(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem("memberEmail");
}

export function getAuthenticatedMemberId(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem("memberId");
}
