import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors/app.error";

export function appErrorHandler(err: AppError, req: Request, res: Response, next: NextFunction) {
    console.error(err);
 
    const statusCode = err.statusCode || 500;
 
    res.status(statusCode).json({
       message: err.message || "Internal Server Error"
    });
 }
 

export const genericErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}