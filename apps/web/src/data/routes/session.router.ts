import { authedProcedure, requireSession } from "~/data";

export const sessionRouter = {
	me: authedProcedure.handler(({ context }) => {
		const { user } = requireSession(context);

		return { id: user.id, name: user.name };
	}),
};
