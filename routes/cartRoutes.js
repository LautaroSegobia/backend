import express from 'express'; import { createOrder } from '../controllers/cartController.js'; const r = express.Router(); r.post('/', createOrder); export default r;
