import { z } from "zod";
export const categorySchema = z.object({
    nome: z.string().trim().min(2),
    slug: z.string().trim().min(2).optional(),
});
