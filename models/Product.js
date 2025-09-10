import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  nombre: String, precio: Number, stock: Number, marca: String, categoria: String,
  descripcionCorta: String, descripcionLarga: String, envio: Boolean, edadDesde: Number, edadHasta: Number, foto: String, mockId: String
}, { timestamps:true });
const Product = mongoose.model('Product', productSchema);
export default Product;
