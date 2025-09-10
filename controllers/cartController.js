import Product from '../models/Product.js'; import Order from '../models/Order.js';
export const createOrder = async(req,res)=>{ const { items, total, customer } = req.body; if(!items || !Array.isArray(items) || items.length===0) return res.status(400).json({msg:'Carrito vacío'});
 for(const it of items){ if(it.productId){ const prod = await Product.findById(it.productId); if(prod){ prod.stock = Math.max(0, (prod.stock||0) - (it.cantidad||1)); await prod.save(); } } }
 const order = new Order({ items, total, customer }); await order.save(); res.status(201).json({msg:'Pedido guardado', orderId: order._id}); };
