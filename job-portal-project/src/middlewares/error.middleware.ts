/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import HttpException from "../exceptions/http.exception";
import { loggingService } from "../services/logging.service";

export const errorMiddleware = async (err: HttpException, req: Request, res: Response, next: NextFunction) => {
    const status = err.status || 500;
    const isProduction = process.env.NODE_ENV === "production";
    const message = isProduction ? "Internal Server Error" : err.message;
    const match = err.stack!.match(/(https?:\/\/[^\s]+|file:\/\/[^\s]+|\/[^\s]+):\d+:\d+/);
    const fileName = match ? match[1]?.replace(process.cwd(), '') : 'Unknown file';

    if (status >= 500) {
        await loggingService.log('SYSTEM', "ERROR", `${message} in ${fileName}`, err.stack);
    }

    return res.status(status).json({
        success: false,
        error: message
    })
}

export const notFoundMiddleware = (req: Request, res: Response, next: NextFunction) => {
    return res.status(404).json({
        success: false,
        message: `Not found path: ${req.path}`
    })
}