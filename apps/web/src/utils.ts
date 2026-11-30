import type { NextFunction } from "connect";
import type { Request, Response } from "express";

export const checkIsAuthenticated = (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	if (req.isAuthenticated()) {
		return next();
	}

	res.redirect("/");
};
