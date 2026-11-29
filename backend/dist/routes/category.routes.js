import { Router } from "express";
import { createCategory, listCategories } from "../controllers/category.controller.js";
export const categoryRoutes = Router();
categoryRoutes.get("/", listCategories);
categoryRoutes.post("/", createCategory);
