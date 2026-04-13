import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/http-error.js";

export function notFoundHandler(_req: Request, res: Response) {
    res.status(404).json({ ok: false, message: 'Not Found' })
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    if (err instanceof HttpError) {
        return res.status(err.statusCode).json({
            ok: false,
            message: err.message
        })
    }
    const message = err instanceof Error ? err.message : 'Internal Server Error'
    return res.status(500).json({ ok: false, message })
}