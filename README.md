# Ajay Enterprises — Custom Fabrication Website

Static Next.js App Router website deployed on **Firebase Hosting** (`ajay-enterprises-in`), with a **Firebase Cloud Function** (`functions/index.js`) for the AI assistant and **Firestore** for lead capture.

> **Business note:** Ajay Enterprises is strictly a custom **fabrication** workshop (iron main gates, grills & jali, aluminium windows, SS & glass railings, structural steel sheds) in Siktaur, Khorabar, Gorakhpur. It does not deal in or supply raw materials.

## Environment Variables (`.env.local`)

```bash
NEXT_PUBLIC_SITE_URL=https://ajay-enterprises-in.web.app
NEXT_PUBLIC_CHAT_URL=/api/chat

# Firebase Web App Config (for Firestore leads & Analytics)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=ajay-enterprises-in.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=ajay-enterprises-in
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

## Local Development

```bash
npm install
npm run dev
```

## Static Build (`out/`)

```bash
npm run lint
npm run build
```

## Firebase Deployment

1. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   firebase login
   ```
2. Install Cloud Function dependencies:
   ```bash
   cd functions && npm install && cd ..
   ```
3. Store your Groq API key securely as a Firebase Secret:
   ```bash
   firebase functions:secrets:set GROQ_API_KEY
   ```
4. Build and deploy Hosting, Cloud Functions, and Firestore rules:
   ```bash
   npm run build
   firebase deploy --only hosting,functions,firestore:rules
   ```

To deploy only the static site:
```bash
npm run build && firebase deploy --only hosting
```

## Updating Content

- **Business facts** (name, `FOUNDED_YEAR`, phones, address, hours, coordinates): `/data/business.ts`
- **Customer reviews** (empty by default until real reviews are pasted): `/data/testimonials.ts`
- **Hindi / English strings**: `/data/i18n.ts`
