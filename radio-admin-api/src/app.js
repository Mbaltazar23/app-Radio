const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

app.use(cors({
  origin: env.corsOrigin === '*' ? true : env.corsOrigin,
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Radio Admin API funcionando',
  });
});

app.use('/api', authRoutes);
app.use('/api/users', userRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: 'Ruta no encontrada',
  });
});

module.exports = app;