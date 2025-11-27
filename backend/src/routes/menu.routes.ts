import { Elysia, t } from "elysia";
import {
  MenuSchema,
  CreateMenuSchema,
  UpdateMenuSchema,
} from "../schemas/menu.schemas";
import { MenuController } from "../controllers/menu.controllers";

export const menuRoutes = (app: Elysia) =>
  app
    .post("/menu", ({ body }) => MenuController.create(body), {
      body: CreateMenuSchema,
      response: t.Object({ message: t.String(), data: MenuSchema }),
    })

    .get("/menu", ({ query }) => MenuController.list(query), {
      query: t.Object({
        q: t.Optional(t.String()),
        category: t.Optional(t.String()),
        min_price: t.Optional(t.String()),
        max_price: t.Optional(t.String()),
        max_cal: t.Optional(t.String()),
        page: t.Optional(t.String()),
        per_page: t.Optional(t.String()),
        sort: t.Optional(t.String()),
      }),
      response: t.Object({
        data: t.Array(MenuSchema),
        pagination: t.Object({
          total: t.Number(),
          page: t.Number(),
          per_page: t.Number(),
          total_pages: t.Number(),
        }),
      }),
    })

   .get("/menu/:id", ({ params }) => MenuController.get(params.id), {
      params: t.Object({ id: t.String() }),
      response: t.Object({ data: MenuSchema }),
    })

    .put("/menu/:id", ({ params, body }) => MenuController.update(params.id, body), {
      params: t.Object({ id: t.String() }),
      body: UpdateMenuSchema,
      response: t.Object({ message: t.String(), data: MenuSchema }),
    })

    .delete("/menu/:id", ({ params }) => MenuController.remove(params.id), {
      params: t.Object({ id: t.String() }),
      response: t.Object({ message: t.String() }),
    })

    .get("/menu/group-by-category", ({ query }) => MenuController.group(query), {
      query: t.Object({
        mode: t.Optional(t.String()),
        per_category: t.Optional(t.String()),
      }),
    })

    .get("/menu/search", ({ query }) => MenuController.search(query), {
      query: t.Object({
        q: t.Optional(t.String()),
        page: t.Optional(t.String()),
        per_page: t.Optional(t.String()),
      }),
    })

    .get("/menu/smart-search",
      async ({ query }) => {
        return await MenuController.gemini(query);
      },
      {
        query: t.Object({
          text: t.String(),
        }),
      }
    )

