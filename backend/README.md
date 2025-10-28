# Backend - Sistema de Medidores de Luz

API REST desarrollada con NestJS para el sistema de gestión de medidores de luz.

## 🚀 Tecnologías

- **NestJS** - Framework Node.js
- **TypeScript** - Tipado estático
- **PostgreSQL** - Base de datos
- **TypeORM** - ORM
- **JWT** - Autenticación
- **Passport** - Estrategias de autenticación
- **MQTT** - Protocolo IoT
- **Swagger** - Documentación API

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar base de datos (Docker)
cd ../docker
docker-compose up -d

# Modo desarrollo
npm run start:dev

# Build para producción
npm run build

# Iniciar en producción
npm run start:prod
```

## 🔧 Configuración

### Variables de Entorno

Copia `.env.example` a `.env` y configura:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=medidores_luz

# JWT
JWT_SECRET=tu-clave-secreta-cambiar-en-produccion
JWT_EXPIRATION=7d

# MQTT
MQTT_BROKER_URL=mqtt://localhost:1883
MQTT_CLIENT_ID=medidores-backend

# Application
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3001
```

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── auth/           # Módulo de autenticación
│   ├── users/          # Módulo de usuarios
│   ├── locations/      # Módulo de ubicaciones
│   ├── consumption/    # Módulo de consumo
│   ├── expenses/       # Módulo de gastos
│   ├── mqtt/           # Módulo MQTT
│   ├── database/       # Configuración BD
│   └── common/         # Utilidades comunes
└── package.json
```

## 📚 API Endpoints

### Autenticación
- `POST /auth/login` - Iniciar sesión
- `POST /auth/register` - Registrar usuario
- `GET /auth/profile` - Obtener perfil

### Usuarios
- `GET /users` - Listar usuarios
- `GET /users/:id` - Obtener usuario
- `POST /users` - Crear usuario
- `PATCH /users/:id` - Actualizar usuario
- `DELETE /users/:id` - Eliminar usuario

### Ubicaciones
- `GET /locations` - Listar ubicaciones
- `GET /locations/:id` - Obtener ubicación
- `POST /locations` - Crear ubicación
- `PATCH /locations/:id` - Actualizar ubicación
- `DELETE /locations/:id` - Eliminar ubicación
- `PATCH /locations/:id/toggle-active` - Activar/Desactivar

### Consumo
- `GET /consumption` - Listar consumo
- `GET /consumption/:id` - Obtener registro
- `POST /consumption` - Crear registro
- `GET /consumption/location/:id/latest` - Último registro
- `GET /consumption/location/:id/stats` - Estadísticas
- `DELETE /consumption/:id` - Eliminar registro

### Gastos
- `GET /expenses` - Listar gastos
- `GET /expenses/:id` - Obtener gasto
- `POST /expenses` - Crear gasto
- `PATCH /expenses/:id` - Actualizar gasto
- `PATCH /expenses/:id/status/:status` - Cambiar estado
- `DELETE /expenses/:id` - Eliminar gasto
- `GET /expenses/location/:id/total` - Total por ubicación
- `GET /expenses/location/:id/monthly/:year` - Estadísticas mensuales

### MQTT
- `POST /mqtt/publish` - Publicar mensaje (testing)

## 📡 MQTT

### Tópicos

El sistema se suscribe automáticamente a:

- `medidores/+/monofasico` - Datos de medidores monofásicos
- `medidores/+/trifasico` - Datos de medidores trifásicos
- `medidores/+/status` - Estado de medidores

### Formato de Mensajes

**Monofásico:**
```json
{
  "locationId": "uuid",
  "voltage": 220.5,
  "current": 10.2,
  "power": 2250.5,
  "energy": 150.75,
  "powerFactor": 0.95
}
```

**Trifásico:**
```json
{
  "locationId": "uuid",
  "voltageL1": 220.5,
  "voltageL2": 221.2,
  "voltageL3": 219.8,
  "currentL1": 15.5,
  "currentL2": 16.2,
  "currentL3": 14.8,
  "powerL1": 3415.75,
  "powerL2": 3582.24,
  "powerL3": 3253.04,
  "totalPower": 10251.03,
  "frequency": 60
}
```

## 📖 Documentación

La documentación Swagger está disponible en:
```
http://localhost:3000/api/docs
```

## 🗄️ Base de Datos

### Tablas

- `users` - Usuarios del sistema
- `locations` - Ubicaciones con medidores
- `consumptions` - Registros de consumo
- `expenses` - Gastos de energía

### Migraciones

TypeORM está configurado con `synchronize: true` en desarrollo.
Para producción, usar migraciones:

```bash
npm run typeorm migration:generate -- -n MigrationName
npm run typeorm migration:run
```

## 🐳 Docker

El proyecto incluye Docker Compose para:
- PostgreSQL (puerto 5432)
- Mosquitto MQTT (puerto 1883)
- PgAdmin (puerto 5050)

```bash
cd docker
docker-compose up -d
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🚀 Despliegue

### Railway / Render / DigitalOcean

1. Configura las variables de entorno
2. Conecta la base de datos PostgreSQL
3. Despliega desde GitHub

### Docker

```bash
# Build
docker build -t medidores-backend .

# Run
docker run -p 3000:3000 medidores-backend
```

## 📄 Licencia

MIT



