import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import "~/styles/globals.css";

export const metadata: Metadata = {
	title: "BankID Demo",
	description:
		"Norwegian BankID authentication with Next.js, Better Auth and Criipto.",
};

const RootLayout = ({ children }: PropsWithChildren) => (
	<html lang="nb">
		<body className="min-h-dvh antialiased">{children}</body>
	</html>
);

export default RootLayout;
