import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  precio: { type: Number, required: true, min: 0 },
  stock: { type: Number, default: 0, min: 0 },
  marca: { type: String, required: true },
  categoria: { type: String, required: true },
  descripcionCorta: { type: String, default: "" },
  descripcionLarga: { type: String, default: "" },
  envioGratis: { type: Boolean, default: false },
  edadDesde: { type: Number, default: 0 },
  edadHasta: { type: Number, default: 99 },
  imagen: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});
const Product = mongoose.model("Product", productSchema);
export default Product;
