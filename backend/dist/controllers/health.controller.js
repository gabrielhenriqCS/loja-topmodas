export function getHealth(_request, response) {
    return response.status(200).json({
        status: "ok",
        service: "topmodas-api",
        timestamp: new Date().toISOString(),
    });
}
