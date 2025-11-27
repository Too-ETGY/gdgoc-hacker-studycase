import { db } from "../config/firebase";
import { getNextId, filterMenus } from "../services/menu.services";
import { paginate } from "../utils/paginator";
import { groupByCategory } from "../utils/groupBy";
import { MenuSchema } from "../schemas/menu.schemas";
import { aiSmartQuery, auto_description } from "../services/ai";

export const MenuController = {
  async create(body: any) {
    const id = await getNextId();

    const description =
      body.description && body.description.trim() !== ""
        ? body.description
        : await auto_description(body);

    const newMenu = {
      id,
      name: body.name,
      category: body.category,
      price: body.price,
      ingredients: body.ingredients,
      calories: body.calories,
      description,                        // ALWAYS a valid string
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await db.collection("menus").doc(id.toString()).set(newMenu);
    return { message: "Menu created successfully", data: newMenu };
  },

  async list(query: any) {
    const filtered = await filterMenus(query);
    const page = parseInt(query.page || "1");
    const perPage = parseInt(query.per_page || "10");

    return paginate(filtered, page, perPage);
  },

  async get(id: string) {
    const ref = db.collection("menus").doc(id);
    const doc = await ref.get();
    if (!doc.exists) {
      throw { status: 404, message: "Menu not found!" };
    }

    const data = doc.data();

    return {
      data: {
        ...data,
        id: Number(id),
      } as typeof MenuSchema.static,
    };
  },

  async update(id: string, body: any) {
    const ref = db.collection("menus").doc(id);
    const doc = await ref.get();

    if (!doc.exists) {
      throw { status: 404, message: "Menu not found!" };
    }
    const updated = {
      ...doc.data(),
      ...body,
      updated_at: new Date().toISOString(),
    };

    await ref.update(updated);
    return { message: "Menu updated successfully", data: updated };
  },

  async remove(id: string) {
    const ref = db.collection("menus").doc(id);
    const doc = await ref.get();
    if (!doc.exists) {
      throw { status: 404, message: "Menu not found!" };
    }

    await ref.delete();
    return { message: "Menu deleted successfully" };
  },

  async group(query: any) {
    const mode = query.mode || "count";
    const perCategory = query.per_category ? parseInt(query.per_category) : undefined;

    const snapshot = await db.collection("menus").get();
    const menus = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    return { data: groupByCategory(menus, mode, perCategory) };
  },

  async search(query: any) {
    const filtered = await filterMenus({ q: query.q });
    const page = parseInt(query.page || "1");
    const perPage = parseInt(query.per_page || "10");

    return paginate(filtered, page, perPage);
  },

  async runInternal(endpoint:string, params:any) {
    if (endpoint === "/menu") {
      return await this.list(params);
    }
    if (endpoint === "/menu/group-by-category") {
      return await this.group(params);
    }

    return await this.search(params);
  },

  async gemini(query: any) {
    const aiQuery = await aiSmartQuery(query.text);

    const endpoint = aiQuery?.endpoint || "/menu/search";

    const params = Object.fromEntries(
      Object.entries(aiQuery?.params || {}).map(([k, v]) => [
        k,
        typeof v === "string" ? v.toLowerCase() : v
      ])
    );

    const result = await MenuController.runInternal(endpoint, params);

    return {
      endpoint,
      params,
      result,
    };
  }

};
