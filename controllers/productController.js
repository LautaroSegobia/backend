import Product from "../models/Product.js";

export const getAllProducts = async (req, res, next) => {
  try {
    const productos = await Product.find().sort({ createdAt: -1 });
    res.json(productos);
  } catch (err) { next(err); }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Product.findById(id);
    if (!producto) return res.status(404).json({ msg: "Producto no encontrado" });
    res.json(producto);
  } catch (err) { next(err); }
};

export const createProduct = async (req, res, next) => {
  try {
    const nuevo = new Product(req.body);
    const guardado = await nuevo.save();
    res.status(201).json(guardado);
  } catch (err) { next(err); }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const actualizado = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!actualizado) return res.status(404).json({ msg: "Producto no encontrado" });
    res.json(actualizado);
  } catch (err) { next(err); }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const eliminado = await Product.findByIdAndDelete(id);
    if (!eliminado) return res.status(404).json({ msg: "Producto no encontrado" });
    res.json({ msg: "Producto eliminado", id: eliminado._id });
  } catch (err) { next(err); }
};
