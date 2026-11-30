"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";
import { authClient } from "~/lib/auth-client";

export const SignOutButton = () => {
	const router = useRouter();

	const { mutate, isPending } = useMutation({
		mutationFn: () => authClient.signOut(),
		onSuccess: () => {
			router.push("/");
			router.refresh();
		},
	});

	return (
		<Button onClick={() => mutate()} disabled={isPending}>
			{isPending ? "Logger ut …" : "Logg ut"}
		</Button>
	);
};
