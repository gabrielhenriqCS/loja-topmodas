import { prisma } from "../config/prisma.js";
import { gerarSlug } from "../utils/slug.js";
const productInclude = {
    categoria: true,
    imagens: { orderBy: { posicao: "asc" } },
    tamanhos: true,
};
export const productService = {
    list(slugCategoria) {
        return prisma.produto.findMany({
            where: {
                ativo: true,
                ...(slugCategoria ? { categoria: { slug: slugCategoria, ativo: true } } : {}),
            },
            include: { ...productInclude, tamanhos: { where: { ativo: true } } },
            orderBy: { criadoEm: "desc" },
        });
    },
    findById(id) {
        return prisma.produto.findUnique({ where: { id }, include: productInclude });
    },
    async create(input) {
        if (input.categoriaId) {
            const category = await prisma.categoria.findFirst({
                where: { id: input.categoriaId, ativo: true }, select: { id: true },
            });
            if (!category)
                throw Object.assign(new Error("A categoria selecionada não existe ou está inativa."), { status: 400 });
        }
        const base = gerarSlug(input.titulo);
        if (!base)
            throw Object.assign(new Error("Título inválido para gerar slug."), { status: 400 });
        let slug = base;
        let suffix = 2;
        while (await prisma.produto.findUnique({ where: { slug }, select: { id: true } })) {
            slug = `${base}-${suffix++}`;
        }
        return prisma.produto.create({
            data: {
                titulo: input.titulo, slug, descricao: input.descricao || null,
                preco: input.preco, categoriaId: input.categoriaId || null, ativo: input.ativo,
                imagens: { create: input.imagens.map((image, index) => ({
                        urlImagem: image.urlImagem, posicao: image.posicao ?? index,
                    })) },
                tamanhos: { create: input.tamanhos.map((size) => ({
                        tamanho: size.tamanho, quantidadeEstoque: size.quantidadeEstoque, ativo: size.ativo,
                    })) },
            },
            include: productInclude,
        });
    },
    async update(id, input) {
        const current = await prisma.produto.findUnique({ where: { id } });
        if (!current)
            throw Object.assign(new Error("Produto não encontrado."), { status: 404 });
        const titulo = typeof input.titulo === "string" ? input.titulo.trim() : current.titulo;
        const base = gerarSlug(titulo);
        if (!base)
            throw Object.assign(new Error("Título inválido."), { status: 400 });
        const duplicate = await prisma.produto.findFirst({
            where: { slug: base, NOT: { id } }, select: { id: true },
        });
        const slug = duplicate ? `${base}-${id.slice(0, 8)}` : base;
        const categoriaId = input.categoriaId === "" ? null :
            typeof input.categoriaId === "string" ? input.categoriaId : current.categoriaId;
        if (categoriaId) {
            const category = await prisma.categoria.findFirst({
                where: { id: categoriaId, ativo: true }, select: { id: true },
            });
            if (!category)
                throw Object.assign(new Error("Categoria inválida."), { status: 400 });
        }
        const preco = input.preco === undefined ? Number(current.preco) : Number(input.preco);
        if (!Number.isFinite(preco) || preco < 0)
            throw Object.assign(new Error("Preço inválido."), { status: 400 });
        return prisma.produto.update({
            where: { id },
            data: {
                titulo, slug, preco, categoriaId,
                descricao: typeof input.descricao === "string" ? input.descricao : current.descricao,
                ativo: typeof input.ativo === "boolean" ? input.ativo : current.ativo,
            },
            include: productInclude,
        });
    },
    async remove(id) {
        await prisma.produto.delete({ where: { id } });
    },
};
