import { Providers } from "~/app/providers";
import "~/styles/globals.css";

const RootLayout = ({ children }: LayoutProps<"/">) => (
	<html lang="nb">
		<body className="min-h-dvh antialiased">
			<Providers>{children}</Providers>
		</body>
	</html>
);

export default RootLayout;
