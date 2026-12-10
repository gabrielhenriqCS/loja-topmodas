import "dotenv/config";
import z from "zod";


const envSchema = z.object({
    DATABASE_URL: z.url().min(1),
    CLOUDINARY_CLOUD_NAME: z.string().min(1),
    CLOUDINARY_API_KEY: z.string().min(1),
    CLOUDINARY_API_SECRET: z.string().min(1),
})

export const env = envSchema.parse(process.env)