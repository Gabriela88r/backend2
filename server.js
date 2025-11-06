import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import conectarDB from './config/db.js';
import authRoutes from './routes/auth.js';

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);

// Conexión a MongoDB
conectarDB();

// Iniciar servidor
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));
