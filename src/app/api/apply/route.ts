import { NextResponse } from "next/server";
import { createRegistration, getRegistrationCount } from "@/lib/db";
import { CRAFT_BOOTHS } from "@/lib/carnival-data";

const VALID_CRAFT_LABELS = new Set(CRAFT_BOOTHS.map((b) => b.shortLabel));

function generateTicketCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TCC-${num}`;
}

export async function GET() {
  try {
    const count = await getRegistrationCount();
    return NextResponse.json({ count });
  } catch (error) {
    console.error("Failed to fetch registration count:", error);
    return NextResponse.json({ count: 0 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const age = Number(body.age);
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    const rawInterests: unknown[] = Array.isArray(body.interests)
      ? body.interests
      : [];

    if (!name || name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid full name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(age) || age < 12 || age > 99) {
      return NextResponse.json(
        { error: "Please enter a valid 2-digit age (12–99)." },
        { status: 400 }
      );
    }

    const match = contact.match(/^\+91\s*(\d{10})$/);
    if (!match) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number with +91." },
        { status: 400 }
      );
    }
    const normalizedContact = `+91 ${match[1]}`;

    const interests = rawInterests
      .filter((item): item is string => typeof item === "string")
      .filter((item) => VALID_CRAFT_LABELS.has(item));

    if (interests.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one craft you are interested in." },
        { status: 400 }
      );
    }

    // Retry ticket code generation in the rare case of a collision
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const ticketCode = generateTicketCode();
        const registration = await createRegistration({
          ticketCode,
          name,
          age,
          contact: normalizedContact,
          interests,
        });
        return NextResponse.json({ success: true, registration }, { status: 201 });
      } catch (err) {
        if (attempt === 2) throw err;
      }
    }

    return NextResponse.json(
      { error: "Could not issue ticket. Please try again." },
      { status: 500 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Something went wrong while saving your ticket. Please try again." },
      { status: 500 }
    );
  }
}
