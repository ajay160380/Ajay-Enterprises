"use client";

import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore";
import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from "firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "ajay-enterprises-in.firebaseapp.com",
  projectId:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "ajay-enterprises-in",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

function isConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.appId);
}

function getFirebaseApp(): FirebaseApp | null {
  if (typeof window === "undefined" || !isConfigured()) return null;
  if (!appInstance) {
    appInstance =
      getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  }
  return appInstance;
}

export function getDb(): Firestore | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!dbInstance) {
    dbInstance = getFirestore(app);
  }
  return dbInstance;
}

export type LeadPayload = {
  name: string;
  phone: string;
  service: string;
  details: string;
};

export async function saveLead(payload: LeadPayload): Promise<boolean> {
  const db = getDb();
  if (!db) return false;
  await addDoc(collection(db, "leads"), {
    name: payload.name.trim().slice(0, 100),
    phone: payload.phone.trim(),
    service: payload.service.trim().slice(0, 100),
    details: payload.details.trim().slice(0, 1000),
    timestamp: serverTimestamp(),
  });
  return true;
}

export function trackEvent(
  name: string,
  params?: Record<string, string | number>
): void {
  if (typeof window === "undefined" || !isConfigured()) return;
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => {
        if (!supported) return null;
        const app = getFirebaseApp();
        return app ? getAnalytics(app) : null;
      })
      .catch(() => null);
  }
  analyticsPromise
    .then((analytics) => {
      if (analytics) logEvent(analytics, name, params);
    })
    .catch(() => {});
}
