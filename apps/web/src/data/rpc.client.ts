import type { RouterClient } from "@mrpc/core";
import { createClient } from "@mrpc/core/client";
import type { AppRouter } from "~/data/routes";

export const rpc: RouterClient<AppRouter> = createClient<AppRouter>({
	url: "/api/rpc",
});
