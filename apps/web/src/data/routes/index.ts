import "server-only";
import type { InferRouterOutputs } from "@mrpc/core";
import { sessionRouter } from "~/data/routes/session.router";

export const appRouter = {
	session: sessionRouter,
};

export type AppRouter = typeof appRouter;

export type RouterOutputs = InferRouterOutputs<AppRouter>;
