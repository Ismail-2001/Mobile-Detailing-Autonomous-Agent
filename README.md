# Luxury Auto Detailing - Autonomous Agent 🚗🤖

A premium, world-class mobile car detailing platform integrated with an autonomous AI agent for booking, qualification, and customer concierge.

## ✨ Features
- **Elite AI Concierge**: Powered by DeepSeek, handling natural language inquiries and bookings.
- **Autonomous Booking Extraction**: AI automatically structured customer data into JSON and processes bookings.
- **Premium Design System**: Sophisticated "Midnight & Gold" aesthetic with Framer Motion animations.
- **Autonomous Pipeline**: Integrates with Supabase for data and Discord for real-time admin alerts.
- **Fully Responsive**: Optimized for every device.

## 🛠️ Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Animations**: Framer Motion
- **AI Agent**: DeepSeek API
- **Database**: Supabase
- **Notifications**: Discord Webhooks
- **Deployment**: Vercel

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- Supabase Account
- DeepSeek API Key

### 2. Installation
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file with:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_DEEPSEEK_API_KEY=your_deepseek_api_key
VITE_DISCORD_WEBHOOK_URL=your_discord_webhook_url
```

### 4. Run Development Server
```bash
npm run dev
```

## 📦 Deployment
This project is optimized for **Vercel**. Connect your GitHub repository to Vercel for automatic deployments.

## ⚖️ License
MIT
