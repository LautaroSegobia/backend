import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  stock: { type: Number, required: true },
  marca: { type: String, required: true },
  categoria: { type: String, required: true },
  descripcion: String,
  imagen: String,
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
export default Product;
