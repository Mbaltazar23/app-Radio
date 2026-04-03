# 📻 Radio Admin App + API

## Descripción

Proyecto compuesto por:

- **Frontend móvil** en React Native con Expo y TypeScript.
- **Backend API** en Node.js + Express + MySQL.
- Reproducción de radio en vivo.
- Login con usuarios desde API.
- Menú lateral administrativo.
- Creación de usuarios.
- Cambio de imagen de fondo.
- Persistencia local con AsyncStorage.

La app móvil consume la API para autenticación y gestión de usuarios, mientras que la reproducción de radio funciona desde el stream configurado en las constantes. [docs.expo.dev-pr-27115.s3-website-us-east-1.amazonaws](http://docs.expo.dev-pr-27115.s3-website-us-east-1.amazonaws.com/get-started/expo-go/)

***

## Tecnologías

### Frontend
- Expo
- React Native
- TypeScript
- expo-audio
- expo-image-picker
- AsyncStorage

### Backend
- Node.js
- Express
- MySQL
- JWT
- bcryptjs

***

## Requisitos

### Para frontend
- Node.js 18 o superior. Las versiones LTS modernas son las recomendadas para herramientas actuales de Expo y EAS. [docs.expo](https://docs.expo.dev/build/introduction/)
- npm
- Expo Go en Android/iPhone para pruebas rápidas. Expo Go ejecuta la app usando `npx expo start`. [docs.expo](https://docs.expo.dev/more/expo-cli/)

### Para backend
- Node.js 18 o superior. Node 12 puede romper dependencias modernas, especialmente por imports como `node:events`. [developer.mozilla](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs/development_environment)
- MySQL
- npm

### Para builds Android
- Cuenta Expo
- `eas-cli`
- Configuración de EAS Build para generar binarios Android. EAS Build produce binarios instalables y por defecto genera AAB en Android. [docs.expo](https://docs.expo.dev/build-reference/apk/)

***

## Estructura del proyecto

### App React Native
```text
radio-admin-app/
├── App.tsx
├── app.json
├── eas.json
├── package.json
└── src/
    ├── components/
    ├── constants/
    ├── hooks/
    ├── models/
    ├── screens/
    ├── services/
    ├── styles/
    └── types/
```

### API Node.js
```text
radio-admin-api/
├── app.js
├── package.json
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    ├── controllers/
    ├── middlewares/
    ├── routes/
    ├── services/
    └── utils/
```

***

## Instalación del backend

### 1. Clonar
```bash
git clone <URL_DEL_REPOSITORIO>
cd radio-admin-api
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Crear archivo `.env`
Crea un archivo `.env` en la raíz del backend:

```env
PORT=8000

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=radio_admin
DB_USER=root
DB_PASSWORD=

JWT_SECRET=REEMPLAZAR_POR_UNA_LLAVE_SEGURA
JWT_EXPIRES_IN=7d

CORS_ORIGIN=*
```

La llave JWT no debe quedar fija en el código fuente si vas a mover el proyecto entre máquinas o subirlo a producción. Debe ir en variables de entorno, no hardcodeada en el repositorio. [gist.github](https://gist.github.com/joepie91/7105003c3b26e65efcea63f3db82dfba)

### 4. Ejecutar en desarrollo local
```bash
npm run dev
```

### 5. Ejecutar en modo normal
```bash
npm start
```

***

## Instalación del frontend

### 1. Clonar
```bash
git clone <URL_DEL_REPOSITORIO>
cd radio-admin-app
```

### 2. Instalar dependencias
```bash
npx expo install
```

### 3. Configurar la URL de la API

Edita:

```ts
src/constants/app.constants.ts
```

### Para desarrollo local en la misma red
```ts
export const API_BASE_URL = 'http://ip-del-equipo:8000';
```

### Para emulador Android
```ts
export const API_BASE_URL = 'http://10.0.2.2:8000';
```

### Para producción
```ts
export const API_BASE_URL = 'https://tu-dominio.com/api';
```

Si usas Expo Go en un celular físico, debes usar la **IP local de la máquina**, no `localhost`. Expo Go corre la app desde `npx expo start`, pero la API debe apuntar a una IP o dominio accesible desde el dispositivo. [docs.expo.dev-pr-27115.s3-website-us-east-1.amazonaws](http://docs.expo.dev-pr-27115.s3-website-us-east-1.amazonaws.com/get-started/expo-go/)

***

## Ejecutar la app con Expo Go

### Iniciar proyecto
```bash
npx expo start
```

Expo CLI usa ese comando para iniciar el servidor de desarrollo, y si no tienes `expo-dev-client` instalado, el proyecto se abrirá en **Expo Go** por defecto. También puedes forzarlo con `--go`. [github](https://github.com/expo/expo/blob/main/docs/pages/more/expo-cli.mdx)

### Forzar Expo Go
```bash
npx expo start --go
```

### Abrir en Android
```bash
npx expo start
```

Luego:
- escanea el QR con **Expo Go**, o
- presiona `a` para abrir en un emulador Android si ya está listo. Expo CLI permite cambiar el destino durante el flujo de desarrollo. [docs.expo](https://docs.expo.dev/more/expo-cli/)

***

## Builds con EAS

### Instalar EAS CLI
```bash
npm install -g eas-cli
```

### Iniciar sesión (requiere tener cuenta en expo.dev)
```bash
eas login
```

### Configurar EAS en el proyecto (sigue los pasos y despues pedira si quiere solo para android, ios o ambos)
```bash
eas build:configure
```

Expo documenta `eas build:configure` como parte del flujo para preparar el proyecto para EAS Build. [docs.expo](https://docs.expo.dev/build/introduction/)

### Generar APK
```bash
eas build -p android --profile preview
```

Ese perfil debe usar `android.buildType: "apk"` o distribución interna para producir un `.apk`. [docs.expo](https://docs.expo.dev/build-reference/apk/)

### Generar AAB
```bash
eas build -p android --profile production
```

EAS Build usa **AAB** por defecto en Android para publicación en Google Play. [docs.expo](https://docs.expo.dev/build/introduction/)

### Build de ambas plataformas
```bash
eas build --platform all
```

EAS Build también permite compilar varias plataformas usando `--platform all`. [docs.expo](https://docs.expo.dev/build/introduction/)

***

## Instalación del APK

Una vez generado el APK, puedes instalarlo en Android con `adb`:

```bash
adb install ruta/al/archivo.apk
```

Expo documenta ese flujo como una opción para instalar un APK generado por EAS en un dispositivo o emulador Android. [docs.expo](https://docs.expo.dev/build-reference/apk/)

***

## Configuración de secretos

## JWT_SECRET

El backend necesita una llave secreta para firmar tokens JWT. Esa llave debe vivir en el archivo `.env`:

```env
JWT_SECRET=REEMPLAZAR_POR_UNA_LLAVE_SEGURA
```

No pongas el secreto directamente en:
- `src/config/env.js`
- `auth.service`
- controladores
- código subido al repositorio

Los secretos deben estar en variables de entorno para que cada máquina tenga su propia configuración sin editar la lógica del proyecto. [dev](https://dev.to/rockhillz/how-to-generate-a-secure-jwt-secret-using-nodejs-3n57)

***

## Generar una nueva llave secreta en Node.js

Puedes generar una nueva llave JWT segura con este comando:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Ese comando usa `crypto.randomBytes(32)` para generar 32 bytes aleatorios, equivalentes a 256 bits, y luego los convierte a hexadecimal. Es un método válido para generar un secreto JWT fuerte en Node.js. [gist.github](https://gist.github.com/joepie91/7105003c3b26e65efcea63f3db82dfba)

### Ejemplo de salida
```text
e3ff5f077839c1331b1d893a728246685cb7dba9e3a77bffe7d52eaccf660988
```

Luego copias ese valor en:

```env
JWT_SECRET=e3ff5f077839c1331b1d893a728246685cb7dba9e3a77bffe7d52eaccf660988
```

***

## Configuración al clonar en otra máquina

Cuando otra persona clone el proyecto, debe hacer lo siguiente:

### Backend
1. Clonar repositorio.
2. Ejecutar:
```bash
npm install
```
3. Crear `.env`.
4. Configurar:
   - `DB_HOST`
   - `DB_PORT`
   - `DB_NAME`
   - `DB_USER`
   - `DB_PASSWORD`
   - `JWT_SECRET`
   - `CORS_ORIGIN`
5. Crear/importar la base de datos.
6. Ejecutar:
```bash
npm run dev
```

### Frontend
1. Clonar repositorio.
2. Ejecutar:
```bash
npx expo install
```
3. Ajustar `API_BASE_URL` según el entorno:
   - emulador Android: `http://10.0.2.2:8000`
   - celular en red local: `http://IP_LOCAL:8000`
   - producción: `https://dominio.com/api`
4. Ejecutar:
```bash
npx expo start
```

***

## Configuración para hosting cPanel

Si la API se sube a un hosting con cPanel y Passenger:

### Recomendaciones
- usar **Node 18 o superior**, porque Node 12 puede fallar con dependencias modernas. [bacancytechnology](https://www.bacancytechnology.com/qanda/node/cannot-find-module-node-events)
- usar `app.js` en la raíz como startup file, porque cPanel/Passenger suele buscar ese archivo como entrada. [docs.cpanel](https://docs.cpanel.net/knowledge-base/web-services/how-to-install-a-node.js-application/)
- no depender del `server.js` local como archivo de arranque en cPanel. Passenger gestiona el proceso y normalmente requiere exportar la app. [my.kualo](https://my.kualo.com/knowledgebase/123_nodejs/1529_enabling-nodejs-in-cpanel.html)

### `app.js` raíz
```js
const app = require('./src/app');
module.exports = app;
```

### `src/server.js`
Solo para desarrollo local:

```js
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
    });
  } catch (error) {
    console.error('Error al iniciar la API:', error.message);
    process.exit(1);
  }
}

startServer();
```

***

## Variables sensibles

No debes subir estos datos reales al repositorio:

- `JWT_SECRET`
- contraseñas de base de datos
- tokens
- credenciales privadas

Sube solo ejemplos, por ejemplo un `.env.example`:

```env
PORT=8000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=radio_admin
DB_USER=root
DB_PASSWORD=
JWT_SECRET=REEMPLAZAR_POR_UNA_LLAVE_SEGURA
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
```

***

## Solución de problemas

### Error: `Cannot find module 'node:events'`
Tu entorno está usando Node demasiado viejo, normalmente Node 12. Debes cambiar a Node 18 o 20. Ese error aparece por incompatibilidades entre runtime viejo y dependencias modernas. [github](https://github.com/serverless/serverless/issues/12418)

### Error: AsyncStorage undefined token
La API no está devolviendo el token esperado o la URL apunta a una ruta incorrecta. AsyncStorage no acepta `undefined` en `setItem`. [stackoverflow](https://stackoverflow.com/questions/76522527/custom-useasyncstorage-hook-error-passing-null-undefined-as-value-is-not-suppor)

### Error: `Network request failed`
Verifica:
- IP correcta de la API
- mismo WiFi entre celular y backend
- backend escuchando en `0.0.0.0`
- uso de `10.0.2.2` en emulador Android

### Login responde `It works!`
La API en hosting no está apuntando a la app correcta, o cPanel/Passenger está usando el startup file equivocado. [docs.cpanel](https://docs.cpanel.net/knowledge-base/web-services/how-to-install-a-node.js-application/)

***

## Comandos útiles

### Backend
```bash
npm install
npm run dev
npm start
```

### Frontend
```bash
npx expo install
npx expo start
npx expo start --go
```

### EAS
```bash
eas login
eas build:configure
eas build -p android --profile preview
eas build -p android --profile production
```

### Generar JWT_SECRET
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

***

## Notas finales

- Para desarrollo rápido usa **Expo Go**. [docs.expo.dev-pr-27115.s3-website-us-east-1.amazonaws](http://docs.expo.dev-pr-27115.s3-website-us-east-1.amazonaws.com/get-started/expo-go/)
- Para APK/AAB usa **EAS Build**. [docs.expo](https://docs.expo.dev/build-reference/apk/)
- Para producción no dejes credenciales ni secretos fijos en el código. [dev](https://dev.to/rockhillz/how-to-generate-a-secure-jwt-secret-using-nodejs-3n57)
- Si el proyecto se clona en otra máquina, lo primero es configurar `.env` en backend y `API_BASE_URL` en frontend.
