import z from "zod";

export const criarConjuntoSchema = z.object({
    titulo: z.string().min(1, { message: "O título é obrigatório" }),
    slug: z.string().min(1, { message: "O slug é obrigatório" }),
    descricao: z.string().optional(),
    imagemCapa: z.url().optional(),
})

export const atualizarConjuntoSchema = criarConjuntoSchema.partial()