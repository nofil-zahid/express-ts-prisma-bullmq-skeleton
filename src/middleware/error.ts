import type { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { ApiError } from "../utils/api-error";

export const errorConverter = (
	// biome-ignore lint/suspicious/noExplicitAny: <any error is acceptable>
	err: any,
	_req: Request,
	_res: Response,
	next: NextFunction,
) => {
	let error = err;

	if (!(error instanceof ApiError)) {
		const statusCode = error.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
		const message =
			error.message ||
			// biome-ignore lint/suspicious/noExplicitAny: <>
			(httpStatus as any)[statusCode] ||
			"Internal Server Error";
		error = new ApiError(message, statusCode, false, err.stack);
	}

	next(error);
};

export const errorHandler = (
	err: ApiError,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	let { statusCode, message } = err;

	const env = process.env.NODE_ENV || "development";

	if (env === "production" && !err.isOperational) {
		statusCode = httpStatus.INTERNAL_SERVER_ERROR;
		message =
			// biome-ignore lint/suspicious/noExplicitAny: <>
			(httpStatus as any)[httpStatus.INTERNAL_SERVER_ERROR] ||
			"Internal Server Error";
	}

	res.locals.errorMessage = err.message;

	const response = {
		success: false,
		isError: true,
		error: {
			message,
			code: statusCode,
		},
		...(env === "development" && { stack: err.stack }),
	};

	console.error("XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX");
	console.error("Error:", err.message);
	console.error("XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX");

	if (env === "development") {
		console.error(err);
	}

	return res.status(statusCode || 500).json(response);
};
