import Link from "next/link";
import { seo } from "~/lib/seo";

export const generateErrorPageMetadata = () =>
	seo.buildMetadata({
		title: "Innlogging feilet",
		description: "Innloggingen med BankID ble ikke fullført.",
		locale: "nb",
		pathname: "/error",
		index: false,
	});

export const ErrorPage = async ({ searchParams }: PageProps<"/error">) => {
	const { error } = await searchParams;

	return (
		<main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
			<h1 className="text-balance text-3xl font-light tracking-tight text-secondary">
				Innloggingen ble ikke fullført.
			</h1>
			{typeof error === "string" && (
				<p className="font-mono text-sm text-muted">{error}</p>
			)}
			<Link
				href="/"
				className="text-brand underline underline-offset-4 hover:text-brand-strong"
			>
				Prøv på nytt
			</Link>
		</main>
	);
};
