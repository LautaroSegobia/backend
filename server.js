import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import mercadopago from "mercadopago";

// Conexión a Mongo
connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Debug: ver si la variable llega
console.log("🔑 Token MP:", process.env.MERCADO_PAGO_ACCESS_TOKEN ? "OK" : "NO");

// Configuración Mercado Pago
mercadopago.configure({
  access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN,
});

// Endpoint de pago
app.post("/api/pay", async (req, res) => {
  try {
    const preference = {
      items: req.body.map((p) => ({
        title: p.nombre,
        unit_price: p.precio,
        quantity: p.cantidad,
      })),
      back_urls: {
        success: "http://localhost:5173/success",
        failure: "http://localhost:5173/failure",
      },
      auto_return: "approved",
    };

    const response = await mercadopago.preferences.create(preference);
    res.json({ init_point: response.body.init_point });
  } catch (error) {
    console.error("❌ Error MP:", error);
    res.status(500).json({ error: error.message });
  }
});

// Rutas
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
