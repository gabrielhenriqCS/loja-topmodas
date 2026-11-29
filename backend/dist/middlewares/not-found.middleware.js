export function notFoundHandler(_request, response) {
    return response.status(404).json({
        error: "Rota não encontrada.",
    });
}
