import { neon } from "@neondatabase/serverless";

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL environment variable is not configured.");
  }
  return url;
}

export interface RegistrationRecord {
  id: number;
  ticket_code: string;
  name: string;
  age: number;
  contact: string;
  interests: string[];
  created_at: string;
}

export async function createRegistration(input: {
  ticketCode: string;
  name: string;
  age: number;
  contact: string;
  interests: string[];
}): Promise<RegistrationRecord> {
  const sql = neon(getDatabaseUrl());
  const rows = await sql`
    INSERT INTO registrations (ticket_code, name, age, contact, interests)
    VALUES (${input.ticketCode}, ${input.name}, ${input.age}, ${input.contact}, ${input.interests})
    RETURNING id, ticket_code, name, age, contact, interests, created_at
  `;
  return rows[0] as RegistrationRecord;
}

export async function getRegistrationCount(): Promise<number> {
  const sql = neon(getDatabaseUrl());
  const rows = await sql`SELECT COUNT(*)::int AS count FROM registrations`;
  return (rows[0]?.count as number) ?? 0;
}

export async function getRegistrations(): Promise<RegistrationRecord[]> {
  const sql = neon(getDatabaseUrl());
  const rows = await sql`
    SELECT id, ticket_code, name, age, contact, interests, created_at
    FROM registrations
    ORDER BY created_at DESC
  `;
  return rows as RegistrationRecord[];
}
