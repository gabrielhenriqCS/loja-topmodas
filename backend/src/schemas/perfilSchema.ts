import z from "zod";

export const criarPerfilSchema = z.object({
    nome: z.string().min(1, { message: "O nome é obrigatório" }),
    email: z.email().min(1, { message: "O email é obrigatório" }),
    senha: z.string().min(6, { message: "A senha deve ter no mínimo 6 caracteres" }),
})

export type criarPerfilDTO = z.infer<typeof criarPerfilSchema>

export const atualizarPerfilSchema = criarPerfilSchema.partial()
export type atualizarPerfilDTO = z.infer<typeof atualizarPerfilSchema>