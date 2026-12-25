import { Router } from "express";
import { getStaticProducts } from "../controllers/products.js";

const router = Router();

router.get("/:list", getStaticProducts);

export default router;