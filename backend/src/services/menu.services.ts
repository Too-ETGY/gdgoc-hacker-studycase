import { db } from "../config/firebase";
import * as admin from "firebase-admin";

export async function getNextId() {
  const counterRef = db.collection("counters").doc("menuId");
  const doc = await counterRef.get();
  const currentId = doc.exists ? doc.data()?.value || 0 : 0;
  const nextId = currentId + 1;

  await counterRef.set({ value: nextId });
  return nextId;
}

export async function filterMenus(query: any) {
  let q: admin.firestore.Query = db.collection("menus");

  if (query.category) q = q.where("category", "==", query.category);
  if (query.min_price) q = q.where("price", ">=", parseFloat(query.min_price));
  if (query.max_price) q = q.where("price", "<=", parseFloat(query.max_price));
  if (query.max_cal) q = q.where("calories", "<=", parseInt(query.max_cal));

  const snapshot = await q.get();
  let menus = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as any[];

  if (query.q) {
    const qLower = query.q.toLowerCase();
    menus = menus.filter((m) =>
      m.name.toLowerCase().includes(qLower) ||
      m.description.toLowerCase().includes(qLower) ||
      m.ingredients.some((i: string) => i.toLowerCase().includes(qLower))
    );
  }

  if (query.sort) {
    const [field, order] = query.sort.split(":");
    menus.sort((a, b) =>
      order === "asc" ? a[field] - b[field] : b[field] - a[field]
    );
  }

  return menus;
}

export async function findMenuById(id?: string|null) {
  if(id) {
    const doc = await db.collection("menus").doc(id).get();
    return doc.data();
  }
  return null;
}
