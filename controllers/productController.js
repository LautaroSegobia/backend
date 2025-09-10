import Product from '../models/Product.js';
export const getAll = async (req,res)=>{ const prods = await Product.find(); res.json(prods); };
export const getById = async(req,res)=>{ const p = await Product.findById(req.params.id); if(!p) return res.status(404).json({msg:'No encontrado'}); res.json(p); };
export const create = async(req,res)=>{ const p = new Product(req.body); await p.save(); res.status(201).json(p); };
export const update = async(req,res)=>{ const p = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true}); if(!p) return res.status(404).json({msg:'No encontrado'}); res.json(p); };
export const remove = async(req,res)=>{ const p = await Product.findByIdAndDelete(req.params.id); if(!p) return res.status(404).json({msg:'No encontrado'}); res.json({msg:'Eliminado'}); };
