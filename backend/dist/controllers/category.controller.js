import { categorySchema } from "../schemas/category.schema.js";
import { categoryService } from "../services/category.service.js";
export async function listCategories(_request, response) {
    return response.json(await categoryService.list());
}
export async function createCategory(request, response) {
    const parsed = categorySchema.safeParse(request.body);
    if (!parsed.success)
        return response.status(400).json({ error: "Dados inválidos.", details: parsed.error.issues });
    const category = await categoryService.create(parsed.data.nome, parsed.data.slug);
    return response.status(201).json(category);
}
