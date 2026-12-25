import type { Request, Response } from "express";
import { MOCK_PRODUCTS, CLOTHING_PRODUCTS, ITEM_PRODUCTS } from "../data/products.js";

export async function getStaticProducts(req: Request, res: Response) {
    const productsList = req.params.list === "mock" ? MOCK_PRODUCTS : req.params.list === "clothing" ? CLOTHING_PRODUCTS : ITEM_PRODUCTS;
    res.json(productsList);
}