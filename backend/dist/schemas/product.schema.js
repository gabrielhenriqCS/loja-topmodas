import { z } from "zod";
export const productSchema = z.object({
    titulo: z.string().trim().min(3),
    descricao: z.string().trim().optional(),
    categoriaId: z.union([z.uuid(), z.literal("")]).optional(),
    preco: z.coerce.number().finite().min(0),
    imagens: z.array(z.object({
        urlImagem: z.string().url(),
        posicao: z.number().int().min(0).optional(),
    })).default([]),
    tamanhos: z.array(z.object({
        tamanho: z.string().trim().min(1),
        quantidadeEstoque: z.number().int().min(0).default(0),
        ativo: z.boolean().default(true),
    })).default([]),
    ativo: z.boolean().default(true),
});
export const updateProductSchema = productSchema.partial();
