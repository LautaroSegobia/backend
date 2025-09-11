import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload || !Array.isArray(payload.items) || payload.items.length === 0) {
      return res.status(400).json({ msg: "El carrito no puede estar vacío" });
    }
    if (typeof payload.total !== "number") {
      return res.status(400).json({ msg: "Total inválido" });
    }

    console.log("Pedido recibido:", JSON.stringify(payload, null, 2));

    for (const it of payload.items) {
      if (it.productId) {
        const prod = await Product.findById(it.productId);
        if (prod) {
          prod.stock = Math.max(0, (prod.stock || 0) - (it.cantidad || 0));
          await prod.save();
        }
      }
    }

    const order = new Order({
      items: payload.items,
      total: payload.total,
      customer: payload.customer || {}
    });

    const saved = await order.save();
    res.status(201).json({ msg: "Pedido guardado", orderId: saved._id });

  } catch (err) { next(err); }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { next(err); }
};
