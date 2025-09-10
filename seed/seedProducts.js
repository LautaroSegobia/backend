import fetch from 'node-fetch';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
dotenv.config();
const MONGO = process.env.MONGODB_URI;
if(!MONGO){ console.error('MONGODB_URI missing'); process.exit(1);}
const seed = async()=>{ await mongoose.connect(MONGO); console.log('Connected'); await Product.deleteMany(); const resp = await fetch('https://686ffc61465674424801243c.mockapi.io/productos'); const data = await resp.json(); const docs = data.map(item=>({ nombre: item.nombre||'', precio: Number(item.precio)||0, stock: Number(item.stock)||0, marca: item.marca||'', categoria: item.categoria||'', descripcionCorta: item.descripcionCorta||'', descripcionLarga: item.descripcionLarga||'', envio: item.envio===true||item.envio==='true'||false, edadDesde: item.edadDesde||0, edadHasta: item.edadHasta||0, foto: item.foto||'', mockId: item.id||'' })); await Product.insertMany(docs); console.log('Inserted', docs.length); mongoose.connection.close(); }
seed().catch(e=>{ console.error(e); process.exit(1); });
