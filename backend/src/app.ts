import { Elysia } from "elysia";
import { menuRoutes } from "./routes/menu.routes";
import { cors } from "@elysiajs/cors";

export const app = new Elysia()
    .use(cors())
    .onError(({ code, error, path }) => {
        if (code === 404) return 'fucking not found';
    })
    .use(menuRoutes);
