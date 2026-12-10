


export interface Produto {
    id: number;
    titulo: string;
    slug: string;
    descricao: string | null;
    preco: number;
    ativo: boolean
    categoriaId: number;
}