// scripts/seed.ts
import admin from "firebase-admin";
import "dotenv/config";

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY!);
serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const data = [
  {
    id: 1,
    name: "Es Kopi Susu",
    category: "drinks",
    calories: 180,
    price: 25000,
    ingredients: ["coffee", "milk", "ice", "sugar"],
    description: "Classic iced coffee with milk",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    name: "Nasi Goreng Special",
    category: "main",
    calories: 550,
    price: 30000,
    ingredients: ["rice", "egg", "chicken", "kecap"],
    description: "Nasi goreng with chicken and egg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

async function seed() {
  for (const item of data) {
    await db.collection("menus").doc(String(item.id)).set({
      // omit id field if you prefer; we keep fields except id
      name: item.name,
      category: item.category,
      calories: item.calories,
      price: item.price,
      ingredients: item.ingredients,
      description: item.description,
      created_at: item.created_at,
      updated_at: item.updated_at
    });
    console.log("seeded:", item.name);
  }
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
