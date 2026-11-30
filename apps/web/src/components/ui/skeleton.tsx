import type { ElementType, PropsWithChildren } from "react";

export interface SkeletonProps {
	className?: string;
	fitContent?: boolean;
	as?: ElementType;
}

export const Skeleton = ({
	children,
	className,
	fitContent,
	as: Component = "div",
}: PropsWithChildren<SkeletonProps>) => (
	<Component
		aria-hidden
		className={[
			"animate-pulse rounded-lg bg-border *:invisible",
			fitContent ? "w-fit" : "w-full",
			className,
		]
			.filter(Boolean)
			.join(" ")}
	>
		{children}
	</Component>
);
