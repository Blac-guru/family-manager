// Server-only Firestore operations
// This file should ONLY be imported in API routes and Server Components

import { getAdminFirestore } from "@/lib/services/firebase-admin";
import { getFirestoreClient } from "@/lib/services/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Member } from "@/lib/types/member";
import { mockMembers, directoryMembers } from "@/lib/services/firestore";

// Seed all mock members and directory entries into Firestore
export async function seedMembersToFirestore(): Promise<{
  seeded: number;
  skipped: number;
}> {
  const adminDb = getAdminFirestore();
  const clientDb = adminDb ? null : getFirestoreClient();

  if (!adminDb && !clientDb) {
    throw new Error(
      "Firestore is not configured. Provide admin credentials or client env vars."
    );
  }

  // Convert directory-only entries into minimal Member objects
  const directoryAsMembers: Member[] = directoryMembers.map((entry) => ({
    profile: entry.profile,
    contributions: [],
    insurance: {
      memberId: entry.profile.id,
      covers: [],
      totalPremium: 0,
      renewalDate: entry.profile.joinDate || new Date().toISOString(),
    },
    perks: [],
    responsibilities: [],
  }));

  const membersToSeed: Member[] = [
    ...Object.values(mockMembers),
    ...directoryAsMembers,
  ];

  let seeded = 0;
  let skipped = 0;

  for (const member of membersToSeed) {
    if (adminDb) {
      const ref = adminDb.collection("members").doc(member.profile.id);
      const existing = await ref.get();
      if (existing.exists) {
        skipped += 1;
        continue;
      }
      await ref.set(member);
      seeded += 1;
    } else if (clientDb) {
      const ref = doc(clientDb, "members", member.profile.id);
      const existing = await getDoc(ref);
      if (existing.exists()) {
        skipped += 1;
        continue;
      }
      await setDoc(ref, member);
      seeded += 1;
    }
  }

  return { seeded, skipped };
}
