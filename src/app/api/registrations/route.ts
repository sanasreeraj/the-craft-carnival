import { connection, NextResponse } from "next/server";
import { getRegistrations } from "@/lib/db";
import { calculateTotalFee } from "@/lib/carnival-data";

export async function GET() {
  await connection();
  try {
    const registrations = await getRegistrations();
    const totalPasses = registrations.reduce(
      (sum, r) => sum + (Array.isArray(r.interests) ? r.interests.length : 0),
      0
    );
    const totalRevenue = registrations.reduce(
      (sum, r) => sum + calculateTotalFee(Array.isArray(r.interests) ? r.interests : []),
      0
    );

    return NextResponse.json(
      {
        registrations,
        totalCount: registrations.length,
        totalPasses,
        totalRevenue,
        updatedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch registrations:", error);
    return NextResponse.json(
      { error: "Failed to load registrations from database." },
      { status: 500 }
    );
  }
}
