import z from "zod";

export const criarCategoriaSchema = z.object({
    nome: z.string().min(3),
    ativo: z.boolean().optional(),
})

export type criarCategoriaDTO = z.infer<typeof criarCategoriaSchema>

export const atualizarCategoriaSchema = criarCategoriaSchema.partial()
export type atualizarCategoriaDTO = z.infer<typeof atualizarCategoriaSchema>