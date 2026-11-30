import type { ButtonHTMLAttributes } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
	className,
	type = "button",
	...props
}: ButtonProps) => (
	<button
		type={type}
		className={[
			"rounded-lg border border-brand px-5 py-3 text-brand transition-colors",
			"hover:bg-brand hover:text-brand-contrast",
			"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
			"disabled:cursor-not-allowed disabled:opacity-60",
			className,
		]
			.filter(Boolean)
			.join(" ")}
		{...props}
	/>
);
