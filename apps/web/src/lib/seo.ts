import { createSeo } from "@mckio/next/seo";
import type { Metadata } from "next";
import { env } from "~/lib/env";

const base = createSeo({
	baseUrl: env.BETTER_AUTH_URL,
	siteName: "BankID Demo",
	locales: ["nb"],
	defaultLocale: "nb",
	titleTemplate: "%s · BankID Demo",
	index: true,
});

type BuildMetadataOptions = Parameters<typeof base.buildMetadata>[0];

const buildMetadata = (options: BuildMetadataOptions): Metadata => {
	const metadata = base.buildMetadata(options);
	const canonical = base.absoluteUrl(options.pathname);

	return {
		...metadata,
		alternates: { canonical },
		openGraph: { ...metadata.openGraph, url: canonical },
	};
};

const buildSitemap = (routes: Parameters<typeof base.buildSitemap>[0]) =>
	base.buildSitemap(routes).map((entry, position) => ({
		...entry,
		url: base.absoluteUrl(routes[position].path),
		alternates: undefined,
	}));

export const seo = { ...base, buildMetadata, buildSitemap };
