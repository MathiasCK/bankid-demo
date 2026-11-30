import type { AsyncReturnType } from "@mckio/utils";
import { init, RPCError } from "@mrpc/core";
import type { auth } from "~/lib/auth";

export type Session = NonNullable<AsyncReturnType<typeof auth.api.getSession>>;

export type Context = {
	session: Session | null;
};

const base = init<Context>();

export const requireSession = ({ session }: Context) => {
	if (!session) throw new RPCError("UNAUTHORIZED");

	return session;
};

export const authedProcedure = base.use(({ context, next }) => {
	requireSession(context);

	return next();
});
