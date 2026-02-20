<div align="center">

# ✨ Elite Mobile Detailing: Autonomous Concierge
### A Luxury AI-Powered Booking Platform for High-End Vehicle Restoration

<br/>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![DeepSeek V3](https://img.shields.io/badge/DeepSeek_V3-Business_Intelligence-6366F1?style=for-the-badge)](https://deepseek.com)
[![Supabase](https://img.shields.io/badge/Supabase-Persistence-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Luxury_Animations-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://framer.com/motion)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-Edge_Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

<br/>

> *"True luxury isn't just about the finish; it's about the experience. Elite Concierge automates the entire booking lifecycle with sophisticated intelligence."*

**Elite Mobile Detailing** is a premium, full-stack web application designed for the luxury car care market. It features a bespoke **DeepSeek-V3 autonomous agent** that acts as a digital concierge—qualifying leads, calculating quotes, and processing bookings directly into a secure Supabase backend via a structured "Thought → JSON" extraction protocol.

[**💎 Experience**](#-luxury-features) · [**🏗️ Architecture**](#-system-architecture) · [**🚀 Launch**](#-getting-started) · [**🛡️ Security**](#-security--integrity)

---

</div>

## 📌 The Detailing Friction Problem

Traditional mobile detailing booking suffers from:
- **Phone Tag**: Losing customers because of slow callback times.
- **Pricing Ambiguity**: Customers unsure of what service fits their vehicle.
- **Manual Data Entry**: Business owners wasting hours copying info into calendars.
- **Static Designs**: Landing pages that don't reflect the high-end quality of the service.

**Elite Detailing solves this** by treating the website as a live, intelligent workspace. The AI Concierge handles the heavy lifting, ensuring no lead is left unanswered and every booking is perfectly structured for the business owner.

---

## 💎 Luxury Features

### 🧠 DeepSeek-V3 "Elite Concierge"
The heart of the platform is a sophisticated AI agent (`ChatAgent.tsx`) programmed with the **Elite Detailing Protocol**:
- **Structured Extraction**: Automatically detects when a booking is complete and generates a secure JSON payload.
- **Service Awareness**: Understands the nuance between an *Express Wash* ($50) and a *Ceramic Coating* ($500+).
- **Lead Qualification**: Gently guides users through vehicle info, service selection, and scheduling without human intervention.

### 🎭 Premium Cinematic UI
Built with a "Midnight & Liquid Gold" aesthetic:
- **Glassmorphism**: Sophisticated translucent backgrounds with high-blur diffusion.
- **Framer Motion**: Smooth, high-frame-rate transitions and micro-interactions.
- **Obsidian Dark Mode**: A custom-tailored dark theme designed for premium branding.
- **Responsive Core**: A desktop-grade experience optimized for mobile-first clientele.

### ⚡ Autonomous Data Pipeline
The agent is connected to a high-speed data backbone:
- **Supabase Integration**: Real-time persistence of appointments with automatic status tracking (`pending`, `confirmed`).
- **Discord Webhooks**: Immediate "New Lead" alerts sent to the detailing team with full vehicle and contact details.
- **Zod Validation**: Every piece of data entering the system is strictly typed and validated before storage.

---

## 🏗️ System Architecture

### The Autonomous Booking Flow

```text
┌──────────────────────────────────────────────────────────────┐
│                  Elite Detailing Intelligence Loop           │
│                                                              │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐│
│  │ 1. VISITOR   │─────▶│ 2. CONCIERGE │─────▶│ 3. EXTRACTOR ││
│  │              │      │              │      │              ││
│  │• Service Brows│      │• DeepSeek-V3 │      │• Regex/JSON  ││
│  │• Hero Actions │      │• Reason/Act  │      │• Validation  ││
│  └──────────────┘      └──────┬───────┘      └──────┬───────┘│
│                               │                     │        │
│                               ▼                     ▼        │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐│
│  │ 6. ALERT     │◀─────│ 5. PERSIST   │◀─────│ 4. PROCESS   ││
│  │              │      │              │      │              ││
│  │• Discord Hook│      │• Supabase DB │      │• Booking Svc ││
│  │• Owner Notif │      │• Appointment │      │• Transaction ││
│  └──────────────┘      └──────────────┘      └──────────────┘│
└──────────────────────────────────────────────────────────────┘
```

### Module Breakdown

| Namespace | Responsibility |
|---|---|
| `src/components/ChatAgent` | The main interaction hub. Manages agent visibility and real-time messaging. |
| `src/hooks/useAgent` | Orchestrates the DeepSeek-V3 API and the JSON extraction logic. |
| `src/lib/bookingService` | The "Brain-to-DB" bridge. Handles Supabase insertions and notification triggers. |
| `src/lib/supabase` | Configures the secure client connection for data persistence. |
| `src/components/Services` | Dynamic rendering of luxury detailing service tiers and pricing. |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** `18.x` or higher
- **Supabase Account** (For the appointments database)
- **DeepSeek API Key** (Primary AI Engine)

### 2. Installation
```bash
git clone https://github.com/Ismail-2001/Mobile-Detailing-Autonomous-Agent.git
cd Mobile-Detailing-Autonomous-Agent
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_DEEPSEEK_API_KEY=your_deepseek_key
VITE_DISCORD_WEBHOOK_URL=your_discord_hook
```

### 4. Deploy
```bash
# Start development server
npm run dev

# Build for production (Vercel/Netlify ready)
npm run build
```

---

## 🛡️ Security & Integrity

- **Environment Isolation**: API keys are strictly client-side isolated via Vite's `import.meta.env` system.
- **SQL RLS Policies**: Recommended Row Level Security (RLS) on the Supabase `appointments` table to prevent unauthorized data scraping.
- **PII Handling**: The agent is instructed to only collect essential booking information, maintaining a "minimal data footprint" approach.

---

<div align="center">

**Built for the elite detailing industry. Powered by DeepSeek-V3.**

*Elevate your brand with autonomous intelligence.*

Built with ❤️ by [Ismail Sajid](https://github.com/Ismail-2001)

</div>
