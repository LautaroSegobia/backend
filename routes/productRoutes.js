import express from 'express'; 
import { getAll, getById, create, update, remove } 

from '../controllers/productController.js'; const r = express.Router(); r
.get('/', getAll); 
r.get('/:id', getById); 
r.post('/', create); 
r.put('/:id', update); 
r.delete('/:id', remove); 

export default r;
