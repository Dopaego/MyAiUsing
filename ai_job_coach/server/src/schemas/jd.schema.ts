import { z } from 'zod'

export const parseJDSchema = z.object({
    jdText: z.string().min(20, 'JD内容至少20个字符'),
})