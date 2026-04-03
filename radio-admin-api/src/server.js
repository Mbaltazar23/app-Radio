const app = require('./app');
const env = require('./config/env');
const pool = require('./config/db');

async function startServer() {
  try {
    const connection = await pool.getConnection();
    connection.release();

    const host = '0.0.0.0';
    const port = env.port || 8000;

    app.listen(port, host, () => {
      console.log(`API ejecutándose en http://${host}:${port}`);
      console.log(`Prueba también desde tu red local con: http://TU_IP_LAN:${port}`);
    });
  } catch (error) {
    console.error('Error al iniciar la API:', error.message);
    process.exit(1);
  }
}

startServer();