"use client";

import { useEffect, useState } from "react";
import { Member } from "@/lib/types/member";
import { getMemberData, getDefaultMember } from "@/lib/services/firestore";
import { getAuthenticatedMemberId } from "@/lib/services/auth";

export function useAuthenticatedMember() {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMember = async () => {
      // Try to get the authenticated member ID from session
      const memberId = getAuthenticatedMemberId();

      let memberData: Member | null = null;

      if (memberId) {
        // Fetch the specific member based on their ID
        memberData = await getMemberData(memberId);
      }

      // If no authenticated member or fetch failed, use default
      if (!memberData) {
        memberData = getDefaultMember();
      }

      setMember(memberData);
      setLoading(false);
    };

    loadMember();
  }, []);

  return { member, loading };
}
