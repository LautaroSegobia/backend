import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: false },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  cantidad: { type: Number, default: 1, min: 1 },
  subtotal: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  items: [itemSchema],
  total: { type: Number, required: true },
  customer: {
    nombre: { type: String },
    email: { type: String },
    direccion: { type: String }
  },
  estado: { type: String, default: "recibido" },
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model("Order", orderSchema);
export default Order;
