import { App, cert, getApps, initializeApp } from "firebase-admin/app";
import { Firestore, getFirestore } from "firebase-admin/firestore";

function getAdminConfig() {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

  if (privateKey && privateKey.includes("\\n")) {
    privateKey = privateKey.replace(/\\n/g, "\n");
  }

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return { projectId, clientEmail, privateKey } as const;
}

let cachedAdminApp: App | null = null;
let cachedAdminDb: Firestore | null = null;

export function getAdminApp(): App | null {
  if (cachedAdminApp) return cachedAdminApp;

  const config = getAdminConfig();
  if (!config) return null;

  const creds = cert({
    projectId: config.projectId,
    clientEmail: config.clientEmail,
    privateKey: config.privateKey,
  });

  cachedAdminApp = getApps().length
    ? getApps()[0]
    : initializeApp({ credential: creds });
  return cachedAdminApp;
}

export function getAdminFirestore(): Firestore | null {
  if (cachedAdminDb) return cachedAdminDb;
  const app = getAdminApp();
  if (!app) return null;
  cachedAdminDb = getFirestore(app);
  return cachedAdminDb;
}
