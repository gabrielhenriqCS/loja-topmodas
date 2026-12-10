import { z } from "zod"

export const criarProdutoSchema = z.object({
    titulo: z.string().min(3, { message: "O título é obrigatório" }),
    descricao: z.string().nullable().optional(),
    preco: z.number().positive().refine((val) => Number.isFinite(val) && Number.isInteger(val * 100), {
        message: "O preço deve ser um número válido",
    }),
    ativo: z.boolean().optional(),
    categoriaId: z.number().int().positive(),
    imagens: z.array(z.url().optional()),
    tamanhos: z.array(z.string().min(1).optional())
})

export type criarProdutoDTO = z.infer<typeof criarProdutoSchema>

export const atualizarProdutoSchema = criarProdutoSchema.partial()
export type atualizarProdutoDTO = z.infer<typeof atualizarProdutoSchema>