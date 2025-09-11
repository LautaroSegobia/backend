import express from "express";
import {
  getAllProducts, getProductById, createProduct, updateProduct, deleteProduct
} from "../controllers/productController.js";
import validateObjectId from "../utils/validateObjectId.js";

const router = express.Router();
router.get("/", getAllProducts);
router.get("/:id", validateObjectId, getProductById);
router.post("/", createProduct);
router.put("/:id", validateObjectId, updateProduct);
router.delete("/:id", validateObjectId, deleteProduct);
export default router;
