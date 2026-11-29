import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { routes } from "./routes/index.js";
export const app = express();
app.use(helmet());
app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.get("/", (_request, response) => {
    response.json({ name: "Top Modas API", docs: "Documentação em construção." });
});
app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);
