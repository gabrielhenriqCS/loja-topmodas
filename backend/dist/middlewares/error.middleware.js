export const errorHandler = (error, _request, response, _next) => {
    const status = typeof error?.status === "number" ? error.status : 500;
    if (status >= 500)
        console.error("Erro na API:", error);
    return response.status(status).json({
        error: status >= 500 ? "Erro interno do servidor." : error.message,
    });
};
