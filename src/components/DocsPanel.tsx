import React from 'react';
import { Database, Network, Layout, Terminal, CheckCircle } from 'lucide-react';

export default function DocsPanel() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-zinc-100" id="docs-panel-container">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-amber-400 mb-4 font-bold">BarberBook Core Architecture</h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Explore the official Next.js 15, Prisma ORM, and PostgreSQL database blueprint, alongside API specifications and production-ready implementation wireframes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Side menu to jump to sections locally */}
        <div className="md:col-span-1 space-y-2">
          <div className="sticky top-24 bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-1">
            <p className="text-xs text-amber-500 font-mono font-bold tracking-widest mb-3 uppercase">DOCS DIRECTORY</p>
            <a href="#schema" className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-amber-400 hover:bg-zinc-800/50 rounded-lg">
              <Database className="w-4 h-4 text-amber-400" /> Database Schema
            </a>
            <a href="#api" className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-amber-400 hover:bg-zinc-800/50 rounded-lg">
              <Network className="w-4 h-4 text-amber-400" /> API Endpoints
            </a>
            <a href="#wireframes" className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-amber-400 hover:bg-zinc-800/50 rounded-lg">
              <Layout className="w-4 h-4 text-amber-400" /> UI/UX Wireframes
            </a>
            <a href="#plan" className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-amber-400 hover:bg-zinc-800/50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-amber-400" /> Implementation Plan
            </a>
          </div>
        </div>

        {/* Right Side detailed schemas */}
        <div className="md:col-span-3 space-y-12">
          {/* DATABASE SCHEMA */}
          <section id="schema" className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-7 h-7 text-amber-400" />
              <h2 className="text-2xl font-serif text-white font-bold">1. Prisma & PostgreSQL Database Schema</h2>
            </div>
            <p className="text-sm text-zinc-400 mb-6">
              Our relational schema guarantees referential integrity, supports multiple currencies, tracking of available booking schedules, client reviews, loyalty reward points, and invoice billing records.
            </p>

            <div className="bg-zinc-950 p-4 rounded-lg overflow-x-auto font-mono text-xs text-green-400 border border-zinc-800">
              <pre>{`datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  USER
  BARBER
  ADMIN
}

enum AppointmentStatus {
  UPCOMING
  COMPLETED
  CANCELLED
}

enum PaymentStatus {
  PENDING
  PAID
  REFUNDED
}

model User {
  id            String        @id @default(uuid())
  email         String        @unique
  passwordHash  String
  name          String
  role          Role          @default(USER)
  avatar        String?
  phone         String?
  loyaltyPoints Int           @default(0)
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  appointments  Appointment[] @relation("CustomerAppointments")
  reviews       Review[]
  barberProfile Barber?       @relation("BarberUserProfile")
  sentMessages  Message[]     @relation("Sender")
  recMessages   Message[]     @relation("Receiver")
}

model Barber {
  id           String        @id @default(uuid())
  userId       String        @unique
  user         User          @relation("BarberUserProfile", fields: [userId], references: [id], onDelete: Cascade)
  title        String        // e.g. "Master Stylist"
  bio          String        @db.Text
  location     String
  latitude     Float
  longitude    Float
  rating       Float         @default(5.0)
  reviewsCount Int           @default(0)
  isVerified   Boolean       @default(false)
  gallery      String[]      // URLs
  services     Service[]
  appointments Appointment[]
  schedules    Schedule[]
  reviews      Review[]
}

model Service {
  id           String        @id @default(uuid())
  barberId     String
  barber       Barber        @relation(fields: [barberId], references: [id], onDelete: Cascade)
  name         String
  duration     Int           // in minutes
  price        Float
  category     String        // e.g. "haircut", "shave"
  description  String        @db.Text
  appointments Appointment[] @relation("AppointmentServices")
}

model Schedule {
  id         String   @id @default(uuid())
  barberId   String
  barber     Barber   @relation(fields: [barberId], references: [id], onDelete: Cascade)
  dayOfWeek  Int      // 0 = Sunday, 1 = Monday etc
  isWorking  Boolean  @default(true)
  startTime  String   // "09:00"
  endTime    String   // "18:00"
}

model Appointment {
  id            String            @id @default(uuid())
  customerId    String
  customer      User              @relation("CustomerAppointments", fields: [customerId], references: [id], onDelete: Cascade)
  barberId      String
  barber        Barber            @relation(fields: [barberId], references: [id], onDelete: Cascade)
  date          DateTime          // YYYY-MM-DD
  timeSlot      String            // "14:30"
  status        AppointmentStatus @default(UPCOMING)
  totalAmount   Float
  paymentMethod String            // "stripe" or "cash"
  paymentStatus PaymentStatus     @default(PENDING)
  notes         String?
  stripeId      String?
  createdAt     DateTime          @default(now())
  pointsEarned  Int               @default(0)
  services      Service[]         @relation("AppointmentServices")
  payments      Payment[]
}

model Review {
  id         String   @id @default(uuid())
  barberId   String
  barber     Barber   @relation(fields: [barberId], references: [id], onDelete: Cascade)
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  rating     Int
  text       String   @db.Text
  createdAt  DateTime @default(now())
}

model Payment {
  id            String        @id @default(uuid())
  appointmentId String
  appointment   Appointment   @relation(fields: [appointmentId], references: [id], onDelete: Cascade)
  amount        Float
  status        PaymentStatus
  provider      String        // "stripe" or "cash"
  transactionId String?
  createdAt     DateTime      @default(now())
}

model Message {
  id         String   @id @default(uuid())
  senderId   String
  sender     User     @relation("Sender", fields: [senderId], references: [id], onDelete: Cascade)
  receiverId String
  receiver   User     @relation("Receiver", fields: [receiverId], references: [id], onDelete: Cascade)
  text       String   @db.Text
  createdAt  DateTime @default(now())
  isRead     Boolean  @default(false)
}`}</pre>
            </div>
          </section>

          {/* API ENDPOINTS */}
          <section id="api" className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300">
            <div className="flex items-center gap-3 mb-4">
              <Network className="w-7 h-7 text-amber-400" />
              <h2 className="text-2xl font-serif text-white font-bold font-serif-luxury">2. Next.js 15 API Endpoints Structure</h2>
            </div>
            <p className="text-sm text-zinc-400 mb-4">
              Next.js 15 uses server routing patterns placed under standard Router handlers (`app/api/*/route.ts`).
            </p>

            <div className="space-y-4">
              <div className="border border-zinc-800 p-3 rounded-lg">
                <span className="bg-green-950 text-green-400 text-xs px-2 py-1 rounded font-mono font-bold mr-2">POST</span>
                <span className="font-mono text-sm text-zinc-100">/api/auth/register</span>
                <p className="text-xs text-zinc-400 mt-2">Creates a new user account (Customer, Barber, Admin roles) with password hashing using bcrypt or NextAuth adapters.</p>
              </div>

              <div className="border border-zinc-800 p-3 rounded-lg">
                <span className="bg-blue-950 text-blue-400 text-xs px-2 py-1 rounded font-mono font-bold mr-2">GET</span>
                <span className="font-mono text-sm text-zinc-100">/api/barbers?service=X&location=Y&price=Z</span>
                <p className="text-xs text-zinc-400 mt-2">Searches and paginates matching barbers with coordinates for Google Maps plotting.</p>
              </div>

              <div className="border border-zinc-800 p-3 rounded-lg">
                <span className="bg-green-950 text-green-400 text-xs px-2 py-1 rounded font-mono font-bold mr-2">POST</span>
                <span className="font-mono text-sm text-zinc-100">/api/bookings/checkout-session</span>
                <p className="text-xs text-zinc-400 mt-2">Generates a secure mock/live Stripe Checkout session passing line items, booking times, and custom redirect confirmations parameters.</p>
              </div>

              <div className="border border-zinc-800 p-3 rounded-lg">
                <span className="bg-purple-950 text-purple-400 text-xs px-2 py-1 rounded font-mono font-bold mr-2">PATCH</span>
                <span className="font-mono text-sm text-zinc-100">/api/bookings/[id]/status</span>
                <p className="text-xs text-zinc-400 mt-2">Updates appointment status (cancel, complete, reschedule) reflecting instantly in dynamic dashboard workflows.</p>
              </div>

              <div className="border border-zinc-800 p-3 rounded-lg">
                <span className="bg-green-950 text-green-400 text-xs px-2 py-1 rounded font-mono font-bold mr-2">POST</span>
                <span className="font-mono text-sm text-zinc-100">/api/ai/recommend</span>
                <p className="text-xs text-zinc-400 mt-2">Queries Google Gemini using the `@google/genai` model `gemini-3.5-flash` to structure personalized haircut analysis and recommend suitable templates.</p>
              </div>
            </div>
          </section>

          {/* UI/UX WIREFRAMES */}
          <section id="wireframes" className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300">
            <div className="flex items-center gap-3 mb-4">
              <Layout className="w-7 h-7 text-amber-400" />
              <h2 className="text-2xl font-serif text-white font-bold font-serif-luxury">3. UI/UX Hierarchy & Wireframes</h2>
            </div>
            
            <p className="text-sm text-zinc-400 mb-4">
              Our frontend topology utilizes a luxurious modular layout with spacious negative padding, sharp golds, and clear micro-interactions.
            </p>

            <div className="border border-zinc-800 p-4 rounded-lg bg-zinc-950 font-mono text-xs text-zinc-400 leading-relaxed">
              <p className="text-amber-400 font-bold mb-2">✦ SITE NAVIGATION BLOCK HIERARCHY:</p>
              {`┌── HEADER (Logo | Location Search | Language | Auth Banner)
├── PRIMARY BODY VIEW (Dynamic hash routes container)
│   ├── [View: Home] ──> Hero Banner ──> Search Input ──> Featured Barbers list ──> Loyalty rewards
│   ├── [View: Explore] ──> Filter Sidebar | Interactive Custom Map (SVG Grid) | Card List matches
│   ├── [View: Barber Profile] ──> Bio & Work Album ──> Service Selection ──> Slot selection list
│   ├── [View: Booking Wizard] ──> Select Date/Time ──> User Info & Promo ──> Stripe Form ──> Invoice Out
│   ├── [View: Customer Dash] ──> Streak tracker | Points Coupons | Upcoming & Historic lists
│   ├── [View: Barber Dash] ──> Revenue Graph | Calendar approval ledger | Service editing lists
│   ├── [View: Admin Dash] ──> Verify barbers hub | Flag disputes | Site analytics charts
│   └── [View: AI Advisor] ──> Question profiling ──> Prompt loader ──> Gemini recommendation cards
└── FOOTER (Gold accents, quick links, language toggler, certifications)`}
            </div>
          </section>

          {/* IMPLEMENTATION PLAN */}
          <section id="plan" className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-7 h-7 text-amber-400" />
              <h2 className="text-2xl font-serif text-white font-bold font-serif-luxury">4. Production Deployment Blueprint</h2>
            </div>
            <p className="text-sm text-zinc-400 mb-6">
              Use this step-by-step guideline to launch the complete BarberBook application on your live Next.js, Prisma, and PostgreSQL stacks:
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="text-white font-bold">Database Synchronization</h4>
                  <p className="text-sm text-zinc-400">Initialize Prisma inside your Next.js directory using `npx prisma init`. Setup your Postgres connection URI inside `.env` and push the BarberBook schema via `npx prisma db push` or `npx prisma migrate dev` to activate tables instantly.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="text-white font-bold">Stripe Payments Activation</h4>
                  <p className="text-sm text-zinc-400">Add the official `stripe` dependency. Secure a test publishable and secret key from dashboard.stripe.com. Create the webhook endpoint at `/api/webhooks/stripe` to safely handle completed transactions, unlocking and validating client reservations automatically.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="text-white font-bold">Google Maps Integration</h4>
                  <p className="text-sm text-zinc-400">Add the official `@react-google-maps/api` package. Secure your Maps API key, restrict its HTTP referrer to your domain, and replace the structural SVG maps component with the direct Google Maps provider container, mapping latitude and longitude dynamically.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold">4</div>
                <div>
                  <h4 className="text-white font-bold">Google GenAI SDK Setup</h4>
                  <p className="text-sm text-zinc-400">Specify `GEMINI_API_KEY` in Vercel / Cloud Run secrets. The Next.js 15 backend API endpoint loads the `@google/genai` library and handles model `gemini-3.5-flash` query parsing safely on the server-side, protecting keys from leaks.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
