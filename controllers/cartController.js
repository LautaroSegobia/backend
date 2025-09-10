import Cart from "../models/Cart.js";

export const createCart = async (req, res) => {
  console.log("🛒 Carrito recibido:", req.body);
  const newCart = new Cart({ productos: req.body });
  const saved = await newCart.save();
  res.status(201).json(saved);
};
