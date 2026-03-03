# WritOn

A private, deeply reflective digital journal utilizing AI to unearth patterns and provide insightful teachings.

## Features
- **Cinematic Apple-Level Design**: Cosmic dark minimal theme with Three.js particle backgrounds and glassmorphism.
- **Tiptap Editor**: Rich-text editing with dedicated sections (Day, Work, Reflections, Stuck Moments).
- **Voice Dictation**: Built-in speech-to-text with Web Speech API.
- **AI Analysis**: Get powerful, unfiltered teachings and counter-questions on your entries via OpenAI API.
- **Offline & Cloud**: Choose between 100% offline local storage via Dexie.js (IndexedDB) or Cloud Sync via Supabase.
- **PWA Ready**: Works completely offline (if using local storage) and perfectly on desktop/mobile browsers.
- **Analytics**: Beautiful Recharts mood tracking.

## Getting Started

1. Install dependencies
\`\`\`bash
npm install
\`\`\`

2. Run the development server
\`\`\`bash
npm run dev
\`\`\`

3. On your first open, choose Local Only or Setup Cloud Tracking. You can provide an OpenAI API key locally in Settings.

## Architecture

- **Next.js App Router**: Client components utilized for Dexie.js browser-based data.
- **Zustand**: Local state management for configuration and API keys.
- **Tailwind v4**: Next generation styling platform.

## PWA Note

Wait 10-20 seconds on first load to allow the Service Worker to register to `public/sw.js`. You will then be able to install it offline.
