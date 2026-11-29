import dotenv from "dotenv";
import { z } from "zod";
dotenv.config({ path: "../.env" });
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().positive().default(4000),
    FRONTEND_URL: z.string().url().default("http://localhost:3000"),
    DATABASE_URL: z.string().min(1, "DATABASE_URL não foi definida no .env da raiz"),
});
export const env = envSchema.parse(process.env);
