import { t } from "elysia";

export const MenuSchema = t.Object({
  id: t.Number(),
  name: t.String(),
  category: t.String(),
  calories: t.Number(),
  price: t.Number(),
  ingredients: t.Array(t.String()),
  description: t.String(),
  created_at: t.String(),
  updated_at: t.String(),
});

export const CreateMenuSchema = t.Object({
  name: t.String(),
  category: t.String(),
  calories: t.Number(),
  price: t.Number(),
  ingredients: t.Array(t.String()),
  description: t.String(),
});

export const UpdateMenuSchema = t.Object({
  name: t.Optional(t.String()),
  category: t.Optional(t.String()),
  calories: t.Optional(t.Number()),
  price: t.Optional(t.Number()),
  ingredients: t.Optional(t.Array(t.String())),
  description: t.Optional(t.String()),
});
