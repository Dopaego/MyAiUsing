import type { Request, Response, NextFunction } from "express";
import { parseJDSchema } from "../schemas/jd.schema.js";
import { parseJDText } from "../services/jd.services.js";
import { HttpError } from "../utils/http-error.js";

export function parseJDController(req: Request, res: Response, next: NextFunction) {
    try {
        const validated = parseJDSchema.safeParse(req.body)
        if (!validated.success) {
            throw new HttpError(400, validated.error.issues[0]?.message || '请求参数错误')
        }
        const result = parseJDText(validated.data.jdText)
        res.json({ ok: true, data: result })
    } catch (error) {
        next(error)
    }
}