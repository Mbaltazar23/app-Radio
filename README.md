# ?? Radio Admin App + API

## ?? Descripci¨®n

App React Native (Expo) para radio streaming con:
- Reproducci¨®n de radio en vivo con controles de lock screen
- Autenticaci¨®n de usuarios (admin/editor)
- Panel admin para crear usuarios
- Cambio de imagen de fondo personalizable
- Men¨² lateral deslizante
- Formularios con navegaci¨®n autom¨¢tica de teclado

API Node.js/Express/MySQL para gesti¨®n de usuarios y autenticaci¨®n JWT.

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

## ??? Instalaci¨®n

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

## ?? Configuraci¨®n .env (Backend)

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

# CORS (producci¨®n)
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

| M¨¦todo | Endpoint | Autenticaci¨®n | Descripci¨®n |
|--------|----------|---------------|-------------|
| `POST` | `/login` | No | Login usuario |
| `POST` | `/logout` | S¨ª | Logout |
| `GET` | `/me` | S¨ª | Usuario actual |
| `POST` | `/users` | S¨ª (admin) | Crear usuario |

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

## ?? Configuraci¨®n Frontend

### Desarrollo local
```ts
// app.constants.ts
export const API_BASE_URL = 'http://ip-local:8000';
```

### Producci¨®n (hosting)
```ts
// app.constants.ts
export const API_BASE_URL = 'https://tudominio-o-subdominio/api';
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
   - Startup file: app.js (ra¨ªz)
   - Application URL: /api
3. Run NPM Install
4. Restart app
```

**app.js ra¨ªz (obligatorio para cPanel):**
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
©À©¤©¤ src/
©¦   ©À©¤©¤ components/
©¦   ©À©¤©¤ screens/
©¦   ©À©¤©¤ hooks/
©¦   ©À©¤©¤ services/
©¦   ©À©¤©¤ styles/
©¦   ©¸©¤©¤ constants/
©À©¤©¤ app.json
©¸©¤©¤ package.json

radio-admin-api/
©À©¤©¤ app.js (ra¨ªz para cPanel)
©À©¤©¤ package.json
©¸©¤©¤ src/
    ©À©¤©¤ app.js (Express)
    ©À©¤©¤ server.js (local)
    ©À©¤©¤ routes/
    ©À©¤©¤ config/
    ©¸©¤©¤ controllers/
```

## ?? Comandos ¨²tiles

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
# Setup Node.js App ¡ú Node 18+ ¡ú app.js ¡ú Restart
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
? Startup file = app.js (ra¨ªz)
? Node version = 18+
? Run NPM Install ejecutado
? Restart app
```

### Frontend AsyncStorage "null/undefined"
```
? storageService.setItem() valida valores antes de guardar
? API responde token v¨¢lido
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

**?Listo para clonar y usar!** ??