import { Router } from "express";
import { healthRoutes } from "./health.routes.js";
import { productRoutes } from "./product.routes.js";
import { categoryRoutes } from "./category.routes.js";
export const routes = Router();
routes.use("/health", healthRoutes);
routes.use("/products", productRoutes);
routes.use("/categories", categoryRoutes);
