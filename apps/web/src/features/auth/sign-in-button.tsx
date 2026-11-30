"use client";

import { useMutation } from "@tanstack/react-query";
import { Button } from "~/components/ui/button";
import { authClient } from "~/lib/auth-client";

export const SignInButton = () => {
	const { mutate, isPending } = useMutation({
		mutationFn: () =>
			authClient.signIn.social({
				provider: "criipto",
				callbackURL: "/success",
				errorCallbackURL: "/error",
			}),
	});

	return (
		<Button onClick={() => mutate()} disabled={isPending}>
			{isPending ? "Sender deg videre …" : "Logg inn"}
		</Button>
	);
};
