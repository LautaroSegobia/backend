import mongoose from 'mongoose';
const connectDB = async ()=>{ const uri = process.env.MONGODB_URI; if(!uri){ console.error('MONGODB_URI not set'); process.exit(1);} try{ await mongoose.connect(uri); console.log('Mongo connected'); }catch(e){ console.error(e); process.exit(1);} }; export default connectDB;
