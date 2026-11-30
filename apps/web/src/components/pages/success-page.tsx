import { tryCatch } from "@mckio/utils";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { rpc } from "#rpc";
import { Skeleton } from "~/components/ui/skeleton";
import { SignOutButton } from "~/features/auth";
import { auth } from "~/lib/auth";
import { seo } from "~/lib/seo";

export const generateSuccessPageMetadata = () =>
	seo.buildMetadata({
		title: "Innlogget",
		description: "Du er logget inn med BankID.",
		locale: "nb",
		pathname: "/success",
		index: false,
	});

export const SuccessPageSkeleton = () => (
	<main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
		<Skeleton fitContent>
			<h1 className="text-3xl font-light tracking-tight">Velkommen tilbake</h1>
		</Skeleton>
		<Skeleton fitContent className="h-12" />
	</main>
);

const UnsuspendedSuccessPage = async () => {
	const [me, error] = await tryCatch(rpc.session.me());

	if (error) redirect("/");

	return (
		<main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
			<h1 className="text-balance text-3xl font-light tracking-tight text-secondary">
				Velkommen {me.name}
			</h1>
			<SignOutButton />
		</main>
	);
};

export const SuccessPage = async () => {
	const session = await auth.api.getSession({ headers: await headers() });

	if (!session) redirect("/");

	return (
		<Suspense fallback={<SuccessPageSkeleton />}>
			<UnsuspendedSuccessPage />
		</Suspense>
	);
};
