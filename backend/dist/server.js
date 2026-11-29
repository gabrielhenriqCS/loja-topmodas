import { app } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";
const server = app.listen(env.PORT, () => {
    console.log(`Top Modas API rodando em http://localhost:${env.PORT}`);
});
async function shutdown(signal) {
    console.log(`\nRecebido ${signal}. Encerrando API...`);
    server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
}
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
