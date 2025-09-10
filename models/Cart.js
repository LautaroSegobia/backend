import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  productos: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      cantidad: { type: Number, required: true },
    }
  ]
}, { timestamps: true });

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
