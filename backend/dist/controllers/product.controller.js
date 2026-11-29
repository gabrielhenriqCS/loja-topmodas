import { productSchema, updateProductSchema } from "../schemas/product.schema.js";
import { productService } from "../services/product.service.js";
function routeId(request) {
    const id = request.params.id;
    return Array.isArray(id) ? id[0] : id;
}
export async function listProducts(request, response) {
    const category = typeof request.query.categoria === "string" ? request.query.categoria : undefined;
    response.json(await productService.list(category));
}
export async function getProduct(request, response) {
    const product = await productService.findById(routeId(request));
    if (!product)
        return response.status(404).json({ error: "Produto não encontrado." });
    return response.json(product);
}
export async function createProduct(request, response) {
    const parsed = productSchema.safeParse(request.body);
    if (!parsed.success)
        return response.status(400).json({ error: "Dados inválidos.", details: parsed.error.issues });
    const product = await productService.create(parsed.data);
    return response.status(201).json(product);
}
export async function updateProduct(request, response) {
    const parsed = updateProductSchema.safeParse(request.body);
    if (!parsed.success)
        return response.status(400).json({ error: "Dados inválidos.", details: parsed.error.issues });
    return response.json(await productService.update(routeId(request), parsed.data));
}
export async function deleteProduct(request, response) {
    await productService.remove(routeId(request));
    return response.json({ success: true, message: "Produto removido com sucesso." });
}
