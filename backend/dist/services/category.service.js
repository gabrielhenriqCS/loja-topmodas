import { prisma } from "../config/prisma.js";
import { gerarSlug } from "../utils/slug.js";
export const categoryService = {
    list() {
        return prisma.categoria.findMany({
            where: { ativo: true },
            include: { _count: { select: { produtos: true } } },
            orderBy: { nome: "asc" },
        });
    },
    async create(nome, slug) {
        const slugFinal = slug?.trim() || gerarSlug(nome);
        return prisma.categoria.create({ data: { nome: nome.trim(), slug: slugFinal } });
    },
};
