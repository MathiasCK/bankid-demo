import type { RouterClient } from "@mrpc/core";
import { createCaller } from "@mrpc/core/server";
import { headers } from "next/headers";
import type { AppRouter } from "~/data/routes";
import { appRouter } from "~/data/routes";
import { auth } from "~/lib/auth";

export const rpc: RouterClient<AppRouter> = createCaller(appRouter, {
	context: async () => ({
		session: await auth.api.getSession({ headers: await headers() }),
	}),
});
