import { NextResponse } from "next/server";
import { seedMembersToFirestore } from "@/lib/services/firestore-server";

export async function POST() {
  try {
    const result = await seedMembersToFirestore();
    return NextResponse.json({ ok: true, ...result });
  } catch (error: any) {
    console.error("Seeding members failed", error);
    return NextResponse.json(
      {
        ok: false,
        error: error?.message || "Unexpected error while seeding members",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, message: "Use POST to seed members" });
}
