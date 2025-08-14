// app.js - Punto de entrada del backend
import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import sequelize from './config/db.js';

dotenv.config();
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/api/users', userRoutes);

// Conexión a la BD
sequelize.authenticate()
  .then(() => console.log('✅ Conexión a BD establecida'))
  .catch(err => console.error('❌ Error de conexión:', err));

// Levantar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
