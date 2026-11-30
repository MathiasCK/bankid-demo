import { createFetchHandler } from "@mrpc/core/server";
import { Hono } from "hono";
import { appRouter } from "~/data/routes";
import { auth } from "~/lib/auth";

const rpcHandler = createFetchHandler(appRouter, {
	prefix: "/api/rpc",
	context: async (request) => ({
		session: await auth.api.getSession({ headers: request.headers }),
	}),
});

export const app = new Hono().basePath("/api");

app.on(["GET", "POST"], "/auth/*", (c) => auth.handler(c.req.raw));

app.all("/rpc/*", (c) => rpcHandler(c.req.raw));
