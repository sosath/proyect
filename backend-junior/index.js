const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Configuración DNS porque la ip me bloqueaba

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', require('./routes/userRoutes'));

// Conexión a MONGODB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Conectado exitosamente a MongoDB'))
    .catch(err => console.error('❌ Error de conexión:', err));

// Inicialización del Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});