import { betterAuth } from "better-auth";
import { genericOAuth } from "better-auth/plugins";
import Database from "better-sqlite3";
import { decodeJwt } from "jose";
import { z } from "zod";
import { env } from "~/lib/env";

const criiptoClaimsSchema = z.object({
	sub: z.string().min(1),
	name: z.string().min(1),
});

const toSyntheticEmail = (sub: string) =>
	`${sub.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase()}@criipto.invalid`;

export const auth = betterAuth({
	database: new Database(env.DATABASE_PATH),
	baseURL: env.BETTER_AUTH_URL,
	secret: env.BETTER_AUTH_SECRET,
	basePath: "/api/auth",
	emailAndPassword: { enabled: false },
	plugins: [
		genericOAuth({
			config: [
				{
					providerId: "criipto",
					discoveryUrl: `${env.CRIIPTO_DOMAIN}/.well-known/openid-configuration`,
					clientId: env.CRIIPTO_CLIENT_ID,
					clientSecret: env.CRIIPTO_CLIENT_SECRET,
					scopes: ["openid"],
					authorizationUrlParams: {
						acr_values: "urn:grn:authn:no:bankid",
					},
					getUserInfo: async (tokens) => {
						if (!tokens.idToken) return null;

						const claims = criiptoClaimsSchema.safeParse(
							decodeJwt(tokens.idToken),
						);

						if (!claims.success) return null;

						return {
							id: claims.data.sub,
							name: claims.data.name,
							email: toSyntheticEmail(claims.data.sub),
							emailVerified: false,
							createdAt: new Date(),
							updatedAt: new Date(),
						};
					},
				},
			],
		}),
	],
});
