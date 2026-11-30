import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
	server: {
		BETTER_AUTH_SECRET: z
			.string()
			.min(32)
			.describe("Secret used to sign session cookies and encrypt OAuth state"),
		BETTER_AUTH_URL: z
			.url()
			.describe(
				"Public origin this app is served from, e.g. https://localhost:3000",
			),
		CRIIPTO_DOMAIN: z
			.url()
			.describe("Criipto tenant origin, e.g. https://acme-test.criipto.id"),
		CRIIPTO_CLIENT_ID: z
			.string()
			.min(1)
			.describe("Client ID of the Criipto application"),
		CRIIPTO_CLIENT_SECRET: z
			.string()
			.min(1)
			.describe("Client secret of the Criipto application"),
		DATABASE_PATH: z
			.string()
			.min(1)
			.default("bankid-demo.sqlite")
			.describe("Path to the SQLite file holding users, sessions and accounts"),
	},
	runtimeEnv: process.env,
	emptyStringAsUndefined: true,
	skipValidation: process.env.SKIP_ENV_VALIDATION === "true",
});
