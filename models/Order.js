import mongoose from 'mongoose';
const itemSchema = new mongoose.Schema({ productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, nombre: String, precio: Number, cantidad: Number, subtotal: Number });
const orderSchema = new mongoose.Schema({ items: [itemSchema], total: Number, customer: { nombre: String, email: String, direccion: String } }, { timestamps: true });
const Order = mongoose.model('Order', orderSchema);
export default Order;
