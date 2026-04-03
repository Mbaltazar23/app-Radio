# ?? Radio Admin App + API

## ?? Descripción

App React Native (Expo) para radio streaming con:
- Reproducción de radio en vivo con controles de lock screen
- Autenticación de usuarios (admin/editor)
- Panel admin para crear usuarios
- Cambio de imagen de fondo personalizable
- Menú lateral deslizante
- Formularios con navegación automática de teclado

API Node.js/Express/MySQL para gestión de usuarios y autenticación JWT.

## ?? Requisitos

### Frontend (React Native)
```
Node.js 18+
Expo CLI
Android Studio (para emulador)
```

### Backend (Node.js)
```
Node.js 18+
MySQL 8.0+
npm 9+
```

## ??? Instalación

### 1. Backend API

```bash
# Clonar repositorio
git clone <tu-repo>
cd radio-admin-api

# Instalar dependencias
npm install

# Copiar .env.example
cp .env.example .env

# Configurar .env (ver abajo)
nano .env

# Levantar base de datos
npm run db:setup

# Levantar API
npm run dev
```

### 2. Frontend React Native

```bash
# Clonar repositorio
git clone <tu-repo>
cd radio-admin-app

# Instalar dependencias
npx expo install

# Configurar API_BASE_URL en app.constants.ts
# Cambiar a tu IP local o hosting

# Levantar app
npx expo start
```

## ?? Configuración .env (Backend)

```env
# Puerto
PORT=8000

# Base de datos MySQL
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=radio_admin
DB_USER=root
DB_PASSWORD=

# JWT
JWT_SECRET=tu_clave_super_secreta_aqui_123456789
JWT_EXPIRES_IN=7d

# CORS (producción)
CORS_ORIGIN=https://tu-dominio.com
```

## ??? Estructura Base de Datos

```sql
-- Crear base
CREATE DATABASE radio_admin;

-- Usuarios
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255),
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'editor') DEFAULT 'editor',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuario admin inicial
INSERT INTO users (name, username, password, role) VALUES 
('Administrador', 'admin', '$2a$10$...', 'admin');
```

## ?? Endpoints API

| Método | Endpoint | Autenticación | Descripción |
|--------|----------|---------------|-------------|
| `POST` | `/login` | No | Login usuario |
| `POST` | `/logout` | Sí | Logout |
| `GET` | `/me` | Sí | Usuario actual |
| `POST` | `/users` | Sí (admin) | Crear usuario |

**Login request:**
```json
{
  "username": "admin",
  "password": "123456"
}
```

**Login response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "Admin",
    "username": "admin",
    "role": "admin"
  }
}
```

## ?? Configuración Frontend

### Desarrollo local
```ts
// app.constants.ts
export const API_BASE_URL = 'http://ip-local-maquina:8000';
```

### Producción (hosting)
```ts
// app.constants.ts
export const API_BASE_URL = 'https://tu-dominio-o-subdominio/api';
```

### app.json (Android teclado)
```json
{
  "expo": {
    "android": {
      "softwareKeyboardLayoutMode": "pan"
    }
  }
}
```

## ?? Despliegue cPanel (Hosting)

### Backend API
```
1. Subir archivos a /home/usuario/nodeapps/api-radio/
2. Setup Node.js App:
   - Node version: 18 o 20 (NO 12)
   - Startup file: app.js (raíz)
   - Application URL: /api
3. Run NPM Install
4. Restart app
```

**app.js raíz (obligatorio para cPanel):**
```js
const app = require('./src/app');
module.exports = app;
```

### Frontend (EAS Build)
```bash
eas build:configure
eas build -p android --profile preview
```

## ?? Estructura Archivos

```
radio-admin-app/
+-- src/
¦   +-- components/
¦   +-- screens/
¦   +-- hooks/
¦   +-- services/
¦   +-- styles/
¦   +-- constants/
+-- app.json
+-- package.json

radio-admin-api/
+-- app.js (raíz para cPanel)
+-- package.json
+-- src/
    +-- app.js (Express)
    +-- server.js (local)
    +-- routes/
    +-- config/
    +-- controllers/
```

## ?? Comandos Útiles

```bash
# Backend
npm run dev          # Desarrollo local
npm run db:setup     # Base de datos
npm run db:seed      # Datos iniciales

# Frontend
npx expo start       # Desarrollo
npx expo start --clear # Limpiar cache
eas build -p android # Build APK

# cPanel
# Setup Node.js App ? Node 18+ ? app.js ? Restart
```

## ?? Radio Stream

**URL configurada:**
```
https://ssl.aloncast.com:1665/;
```

**Controles lock screen:**
- `setAudioModeAsync({ shouldPlayInBackground: true })`
- `player.setActiveForLockScreen(true, metadata)`

## ?? Troubleshooting

### Backend cPanel "It works!"
```
? Startup file = app.js (raíz)
? Node version = 18+
? Run NPM Install ejecutado
? Restart app
```

### Frontend AsyncStorage "null/undefined"
```
? storageService.setItem() valida valores antes de guardar
? API responde token válido
```

### Network Request Failed
```
? Local: http://TU_IP_LAN:8000
? Emulador: http://10.0.2.2:8000
? Hosting: https://gtpropiedades.com/api
```

### Teclado no scrollea
```
? react-native-keyboard-aware-scroll-view instalado
? app.json android.softwareKeyboardLayoutMode = "pan"
```

## ?? Licencia

MIT License - uso libre para fines educativos y comerciales.

***

**¡Listo para clonar y usar!**