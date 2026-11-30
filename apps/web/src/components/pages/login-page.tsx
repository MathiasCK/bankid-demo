import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignInButton } from "~/features/auth";
import { auth } from "~/lib/auth";
import { seo } from "~/lib/seo";

export const generateLoginPageMetadata = () =>
	seo.buildMetadata({
		title: "Logg inn",
		description:
			"Logg inn med norsk BankID for å fortsette. Demo bygget på Next.js, Hono og Better Auth.",
		locale: "nb",
		pathname: "/",
	});

export const LoginPage = async () => {
	const session = await auth.api.getSession({ headers: await headers() });

	if (session) redirect("/success");

	return (
		<main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
			<h1 className="text-balance text-3xl font-light tracking-tight text-secondary">
				For å fortsette må du logge deg inn med BankID.
			</h1>
			<SignInButton />
		</main>
	);
};
