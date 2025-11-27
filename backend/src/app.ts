import { Elysia } from "elysia";
import { menuRoutes } from "./routes/menu.routes";

export const app = new Elysia()
    .onError(({ code, error, path }) => {
        if (code === 404) return 'fucking not found';
    })
    .use(menuRoutes);
