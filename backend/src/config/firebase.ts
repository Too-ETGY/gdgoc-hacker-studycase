import "dotenv/config";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY!);

// FIX newline
serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n");

const app = initializeApp({
  credential: cert(serviceAccount as any),
});

export const db = getFirestore(app);
