# 🎪 The Craft Carnival

> *Step right up!* A 7-day Vintage Fairground Art & Craft Workshop website and ticket-booth registration system.

---

## 🎟️ About The Workshop

| Detail | Info |
| :--- | :--- |
| **Event** | The Craft Carnival |
| **Dates** | 25 Dec – 31 Dec |
| **Time** | 03:00 – 06:00 PM |
| **Hosts** | Potnuru Krutika & Tangudu Tanisha |
| **Venue** | Maharani Peta, Jeypore - 764001 |
| **Ages** | 12+ |
| **Price** | TBD |
| **Contact** | +91 9438765520 |

---

## 🎨 Inside The Big Top (4 Craft Booths)

1. **Booth 01 — Old English Calligraphy**  
   Traditional blackletter penmanship with broad-edge nibs, ink, and ornamental flourishes.
2. **Booth 02 — Metal Embossing**  
   Tracing and pressing metal or foil sheets into raised 3D relief medallions and art.
3. **Booth 03 — Gouache Art**  
   Velvety, opaque matte water-based painting and rich color layering on textured paper.
4. **Booth 04 — Paper-Cut Illustrations**  
   Hand-cut layered paper silhouettes and dimensional shadowbox scenes.

---

## ✨ Features

- **Vintage Fairground Aesthetic:** Crimson, parchment cream, and mustard gold palette with striped tent awnings, pulsing marquee bulbs, bunting dividers, and carnival stickers.
- **Ticket Booth (`/apply`):** Registration form for Name, Age (`12+`), Contact, and multi-select Craft Booths.
- **Neon Postgres Persistence:** Registrations are stored in Neon Postgres with a unique `TCC-XXXX` ticket code.
- **Downloadable Carnival Ticket:** Generates a personalized **Admit One** ticket that attendees can download as a PNG image.
- **WhatsApp Confirmation:** One-click pre-filled WhatsApp message to confirm registration.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + Google Fonts (`Rye`, `Playfair Display`, `Plus Jakarta Sans`)
- **Animations & Export:** Framer Motion, `canvas-confetti`, `html-to-image`, Lucide Icons
- **Database:** Neon Serverless Postgres (`@neondatabase/serverless`)

---

## 🚀 Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**  
   Copy `.env.example` to `.env.local` and set your Neon Postgres connection string:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST/neondb?sslmode=require"
   ```

3. **Create the database table (if starting fresh):**
   ```sql
   CREATE TABLE IF NOT EXISTS registrations (
     id SERIAL PRIMARY KEY,
     ticket_code VARCHAR(20) NOT NULL UNIQUE,
     name VARCHAR(120) NOT NULL,
     age INTEGER NOT NULL CHECK (age >= 12 AND age <= 120),
     contact VARCHAR(40) NOT NULL,
     interests TEXT[] NOT NULL,
     created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
   );
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` (and `http://localhost:3000/apply`).

---

## ▲ Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in **Vercel**.
3. Under **Project Settings → Environment Variables**, add:
   - **Name:** `DATABASE_URL`
   - **Value:** Your Neon Postgres connection string (e.g. from the Neon Console)
   - **Environments:** Production, Preview, Development
4. Click **Deploy** — Vercel will build and serve both `/` and `/apply` along with `/api/apply`.
