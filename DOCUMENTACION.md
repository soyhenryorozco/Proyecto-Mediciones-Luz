# 📚 DOCUMENTACIÓN COMPLETA - MVP Sistema de Medidores de Luz

**Sistema completo para monitoreo y gestión de medidores de luz con soporte para medidores monofásicos y trifásicos.**

![Stack](https://img.shields.io/badge/Stack-NestJS%20%7C%20Next.js%20%7C%20PostgreSQL%20%7C%20MQTT-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 ÍNDICE

1. [🎯 Características Principales](#-características-principales)
2. [🏗️ Arquitectura del Sistema](#️-arquitectura-del-sistema)
3. [🚀 Tecnologías Utilizadas](#-tecnologías-utilizadas)
4. [📦 Estructura del Proyecto](#-estructura-del-proyecto)
5. [⚡ Inicio Rápido (5 minutos)](#-inicio-rápido-5-minutos)
6. [🛠️ Instalación Detallada](#️-instalación-detallada)
7. [🗑️ Limpieza de Base de Datos](#️-limpieza-de-base-de-datos)
8. [📡 Protocolo MQTT](#-protocolo-mqtt)
9. [🎬 Guía de Demo para Cliente](#-guía-de-demo-para-cliente)
10. [🔧 Configuración Avanzada](#-configuración-avanzada)
11. [🚀 Despliegue a Producción](#-despliegue-a-producción)
12. [🧪 Testing](#-testing)
13. [🆘 Troubleshooting](#-troubleshooting)
14. [📊 API Endpoints](#-api-endpoints)

---

## 🎯 Características Principales

- 🔐 **Autenticación JWT** - Sistema seguro de login y registro
- 👥 **Gestión de Usuarios** - Control de acceso por roles
- 📍 **Ubicaciones** - Administra múltiples medidores
- ⚡ **Consumo en Tiempo Real** - Monitoreo vía MQTT
- 📈 **Monitoreo THD** - Distorsión armónica total
- 💰 **Gestión de Gastos** - Análisis de costos de energía
- 📊 **Dashboards Interactivos** - Gráficas y estadísticas
- 🔌 **Soporte Monofásico y Trifásico** - Ambos tipos de medidores
- 🌐 **Sistema Híbrido** - Información sobre energía renovable

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Database      │
│   Next.js 14    │◄──►│   NestJS        │◄──►│  PostgreSQL     │
│   React 18      │    │   TypeScript    │    │   TypeORM       │
│   Tailwind CSS  │    │   JWT Auth      │    │   PgAdmin       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         │                       │
         │              ┌─────────────────┐
         │              │   MQTT Broker   │
         │              │   Mosquitto     │
         │              │   IoT Protocol  │
         └──────────────┴─────────────────┘
```

### Componentes Principales

| Componente | Tecnología | Descripción |
|------------|------------|-------------|
| **Frontend** | Next.js 14 + React 18 | Interfaz de usuario moderna |
| **Backend** | NestJS + TypeScript | API REST robusta y escalable |
| **Base de Datos** | PostgreSQL + TypeORM | Almacenamiento de datos |
| **MQTT Broker** | Mosquitto | Comunicación IoT en tiempo real |
| **Autenticación** | JWT + Passport | Seguridad de acceso |
| **Contenedores** | Docker | Orquestación de servicios |

---

## 🚀 Tecnologías Utilizadas

### Backend
- **NestJS** - Framework Node.js robusto y escalable
- **TypeScript** - Tipado estático
- **PostgreSQL** - Base de datos relacional
- **TypeORM** - ORM para TypeScript
- **JWT & Passport** - Autenticación y autorización
- **MQTT** - Protocolo de mensajería para IoT
- **Swagger** - Documentación automática de API
- **Docker** - Containerización de servicios

### Frontend
- **Next.js 14** - Framework React con App Router
- **React 18** - Librería UI moderna
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first
- **Recharts** - Gráficas interactivas
- **Axios** - Cliente HTTP
- **React Hook Form** - Manejo de formularios
- **THD Monitoring** - Monitoreo de distorsión armónica

---

## 📦 Estructura del Proyecto

```
PruebasProyectoLuz/
├── backend/              # API NestJS
│   ├── src/
│   │   ├── auth/        # Autenticación JWT
│   │   ├── users/       # Gestión de usuarios
│   │   ├── locations/   # Ubicaciones de medidores
│   │   ├── consumption/ # Registros de consumo y THD
│   │   ├── expenses/    # Gestión de gastos
│   │   ├── mqtt/        # Servicio MQTT
│   │   └── database/    # Configuración BD
│   └── package.json
├── frontend/             # Aplicación Next.js
│   ├── src/
│   │   ├── app/         # Páginas (App Router)
│   │   ├── components/  # Componentes React
│   │   ├── contexts/    # Contextos globales
│   │   ├── services/    # Servicios API
│   │   ├── lib/         # Utilidades
│   │   └── types/       # Tipos TypeScript
│   └── package.json
├── docker/               # Configuración Docker
│   ├── docker-compose.yml
│   └── mosquitto/       # Config MQTT Broker
├── start.sh             # Script de inicio rápido
├── stop.sh              # Script de parada
├── generar-datos-demo.sh # Script para datos de prueba
├── limpiar-base-datos.sh # Script para limpiar BD
└── DOCUMENTACION.md     # Esta documentación
```

---

## ⚡ Inicio Rápido (5 minutos)

### Requisitos Previos
- Node.js 18+ ([Descargar](https://nodejs.org/))
- Docker Desktop ([Descargar](https://www.docker.com/products/docker-desktop))
- Git ([Descargar](https://git-scm.com/))

### Opción 1: Script Automático (Recomendado)

```bash
# 1. Ejecuta el script de inicio
./start.sh

# 2. En otra terminal, inicia el backend
cd backend
npm install
npm run start:dev

# 3. En otra terminal, inicia el frontend
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
npm run dev

# 4. Abre http://localhost:3001
```

### Opción 2: Manual

#### Paso 1: Docker (1 min)
```bash
cd docker
docker-compose up -d
```

#### Paso 2: Backend (2 min)
```bash
cd backend
npm install
npm run start:dev
```
→ Backend en http://localhost:3000

#### Paso 3: Frontend (2 min)
```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
npm run dev
```
→ Frontend en http://localhost:3001

### ✅ Verificación

1. **Docker**: `docker ps` → Deberías ver 3 contenedores
2. **Backend**: http://localhost:3000/api/docs
3. **Frontend**: http://localhost:3001

### 🎯 Primera Sesión

1. Ve a http://localhost:3001/register
2. Crea tu cuenta
3. Inicia sesión
4. Explora el dashboard

---

## 🛠️ Instalación Detallada

### 1. Clonar el Repositorio

```bash
git clone <tu-repositorio>
cd PruebasProyectoLuz
```

### 2. Configurar Docker

```bash
cd docker
docker-compose up -d
```

Esto iniciará:
- ✅ PostgreSQL (puerto 5432)
- ✅ Mosquitto MQTT (puerto 1883)
- ✅ PgAdmin (puerto 5050)

### 3. Configurar Backend

```bash
cd backend
npm install
npm run start:dev
```

**Backend disponible en:** http://localhost:3000  
**Documentación API:** http://localhost:3000/api/docs

### 4. Configurar Frontend

```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
npm run dev
```

**Frontend disponible en:** http://localhost:3001

---

## 🗑️ Limpieza de Base de Datos

Para hacer pruebas desde cero con el cliente:

### Script Automático (Recomendado)
```bash
./limpiar-base-datos.sh
```

### Limpieza Manual
```bash
docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
DELETE FROM thd_measurements;
DELETE FROM consumptions;
DELETE FROM co2_emissions;
DELETE FROM expenses;
DELETE FROM tariffs;
DELETE FROM locations;
"
```

**⚠️ Nota:** Esto mantiene los usuarios para no perder las credenciales de acceso.

---

## 📡 Protocolo MQTT

### Publicar Datos de Consumo

**Medidor Monofásico:**
```bash
mosquitto_pub -h localhost -p 1883 \
  -t "medidores/ubicacion-id/monofasico" \
  -m '{"locationId":"uuid","voltage":220,"current":10,"power":2200,"energy":100,"powerFactor":0.95}'
```

**Medidor Trifásico:**
```bash
mosquitto_pub -h localhost -p 1883 \
  -t "medidores/ubicacion-id/trifasico" \
  -m '{"locationId":"uuid","voltageL1":220,"voltageL2":221,"voltageL3":219,"currentL1":15,"currentL2":16,"currentL3":14,"powerL1":3300,"powerL2":3536,"powerL3":3066,"totalPower":9902,"frequency":60}'
```

**Datos THD (Distorsión Armónica):**
```bash
mosquitto_pub -h localhost -p 1883 \
  -t "medidores/ubicacion-id/thd" \
  -m '{"locationId":"uuid","thdVoltage":2.5,"thdCurrent":3.1,"thdVoltageL1":2.3,"thdVoltageL2":2.7,"thdVoltageL3":2.5,"thdCurrentL1":3.0,"thdCurrentL2":3.2,"thdCurrentL3":3.1}'
```

### Script Automático para Datos de Demo
```bash
./generar-datos-demo.sh
```

---

## 🎬 Guía de Demo para Cliente

### Preparación

1. **Limpiar base de datos:**
   ```bash
   ./limpiar-base-datos.sh
   ```

2. **Obtener IDs de ubicaciones:**
   ```bash
   docker exec medidores-postgres psql -U postgres -d medidores_luz -c "SELECT id, name FROM locations;"
   ```

3. **Crear ubicaciones de prueba:**
   - Ve a http://localhost:3001/locations
   - Crea al menos 2 ubicaciones (1 monofásica, 1 trifásica)

### Demo en Vivo

#### 1. Dashboard Principal
```
URL: http://localhost:3001/dashboard
```
**Muestra:**
- Estadísticas generales
- Banner CO₂
- Ubicaciones recientes

#### 2. Crear Ubicación en Vivo
```
URL: http://localhost:3001/locations
Click: "Nueva Ubicación"
```
Llena rápido:
```
Nombre: Demo en Vivo
Tipo: Monofásico
Dirección: Av. Principal 100
```

#### 3. Enviar Datos MQTT en Vivo
```bash
mosquitto_pub -h localhost -p 1883 \
  -t "medidores/TU-ID/monofasico" \
  -m '{"locationId":"TU-ID","voltage":220,"current":10,"power":2200,"energy":100,"powerFactor":0.95}'
```

#### 4. Mostrar Consumo
```
URL: http://localhost:3001/consumption
```
**Muestra:**
- Datos actuales
- Gráfica en tiempo real
- Historial de mediciones

#### 5. Mostrar THD ⭐
```
URL: http://localhost:3001/thd
```
**Muestra:**
- Alerta THD
- Última medición
- Estadísticas
- Gráfica de distorsión
- Tabla de mediciones

**Envía un dato en vivo:**
```bash
mosquitto_pub -h localhost -p 1883 \
  -t "medidores/TU-ID/thd" \
  -m '{"locationId":"TU-ID","thdVoltage":4.5,"thdCurrent":8.2}'
```

#### 6. API Documentation
```
URL: http://localhost:3000/api/docs
```
**Muestra:**
- Todos los endpoints disponibles
- Documentación interactiva
- Pruebas en vivo

### Orden de la Demo

1. ✅ Dashboard → http://localhost:3001/dashboard
2. ✅ Ubicaciones → http://localhost:3001/locations
3. ✅ Crear ubicación en vivo
4. ✅ Enviar MQTT en vivo
5. ✅ Consumo → http://localhost:3001/consumption
6. ✅ THD → http://localhost:3001/thd ⭐
7. ✅ Gastos → http://localhost:3001/expenses
8. ✅ Swagger → http://localhost:3000/api/docs

---

## 🔧 Configuración Avanzada

### Variables de Entorno

#### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=medidores_luz

JWT_SECRET=tu-clave-secreta-segura
JWT_EXPIRATION=7d

MQTT_BROKER_URL=mqtt://localhost:1883
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3001
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Configuración de Docker

#### docker-compose.yml
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: medidores_luz
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  mosquitto:
    image: eclipse-mosquitto:2.0
    ports:
      - "1883:1883"
      - "9001:9001"
    volumes:
      - ./mosquitto/config:/mosquitto/config
      - ./mosquitto/data:/mosquitto/data
      - ./mosquitto/log:/mosquitto/log

  pgadmin:
    image: dpage/pgadmin4:latest
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@admin.com
      PGADMIN_DEFAULT_PASSWORD: admin
    ports:
      - "5050:80"
    depends_on:
      - postgres
```

---

## 🚀 Despliegue a Producción

### Frontend en Vercel

```bash
cd frontend
npm install -g vercel
vercel --prod
```

### Backend en Railway

1. Conecta tu repositorio en [railway.app](https://railway.app)
2. Agrega PostgreSQL
3. Configura variables de entorno
4. Deploy automático

### Configuración de Producción

#### Backend (.env.production)
```env
DB_HOST=tu-host-postgresql
DB_PORT=5432
DB_USERNAME=tu-usuario
DB_PASSWORD=tu-password
DB_DATABASE=medidores_luz

JWT_SECRET=clave-super-segura-de-produccion
JWT_EXPIRATION=7d

MQTT_BROKER_URL=mqtt://tu-broker-mqtt
PORT=3000
NODE_ENV=production
CORS_ORIGIN=https://tu-frontend.vercel.app
```

#### Frontend (.env.production)
```env
NEXT_PUBLIC_API_URL=https://tu-backend.railway.app
```

---

## 🧪 Testing

```bash
# Backend
cd backend
npm run test

# E2E
npm run test:e2e

# Coverage
npm run test:cov
```

---

## 🆘 Troubleshooting

### "Docker no está corriendo"
→ Inicia Docker Desktop

### "Puerto ya en uso"
→ Termina procesos: `pkill -f "npm run start:dev"`

### "No puedo conectarme al backend"
→ Verifica que esté corriendo en http://localhost:3000

### "Error 404 en el frontend"
→ Crea el archivo `.env.local` con `NEXT_PUBLIC_API_URL=http://localhost:3000`

### "THD no muestra datos"
→ El backend procesa datos THD automáticamente via MQTT

### "Base de datos no conecta"
→ Verifica que Docker esté corriendo: `docker ps`

### "MQTT no funciona"
→ Verifica que Mosquitto esté corriendo en el puerto 1883

---

## 📊 API Endpoints

### Autenticación
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/auth/login` | Iniciar sesión |
| POST | `/auth/register` | Registrar usuario |
| GET | `/auth/profile` | Obtener perfil |

### Usuarios
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/users` | Listar usuarios |
| POST | `/users` | Crear usuario |
| GET | `/users/:id` | Obtener usuario |
| PATCH | `/users/:id` | Actualizar usuario |
| DELETE | `/users/:id` | Eliminar usuario |

### Ubicaciones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/locations` | Listar ubicaciones |
| POST | `/locations` | Crear ubicación |
| GET | `/locations/:id` | Obtener ubicación |
| PATCH | `/locations/:id` | Actualizar ubicación |
| DELETE | `/locations/:id` | Eliminar ubicación |
| PATCH | `/locations/:id/toggle-active` | Activar/desactivar |

### Consumo
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/consumption` | Listar consumos |
| POST | `/consumption` | Crear consumo |
| GET | `/consumption/location/:locationId/latest` | Último consumo |
| GET | `/consumption/location/:locationId/stats` | Estadísticas |
| GET | `/consumption/:id` | Obtener consumo |
| DELETE | `/consumption/:id` | Eliminar consumo |

### THD
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/thd` | Listar mediciones THD |
| POST | `/thd` | Crear medición THD |
| GET | `/thd/location/:locationId/latest` | Última medición THD |
| GET | `/thd/location/:locationId/stats` | Estadísticas THD |
| GET | `/thd/:id` | Obtener medición THD |
| DELETE | `/thd/:id` | Eliminar medición THD |

### Gastos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/expenses` | Listar gastos |
| POST | `/expenses` | Crear gasto |
| GET | `/expenses/location/:locationId/total` | Total gastos |
| GET | `/expenses/location/:locationId/monthly/:year` | Gastos mensuales |
| GET | `/expenses/:id` | Obtener gasto |
| PATCH | `/expenses/:id` | Actualizar gasto |
| DELETE | `/expenses/:id` | Eliminar gasto |

### Tarifas
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/tariffs` | Listar tarifas |
| POST | `/tariffs` | Crear tarifa |
| GET | `/tariffs/active` | Tarifa activa |
| GET | `/tariffs/:id` | Obtener tarifa |
| GET | `/tariffs/:id/calculate` | Calcular costo |
| PATCH | `/tariffs/:id` | Actualizar tarifa |
| DELETE | `/tariffs/:id` | Eliminar tarifa |

---

## 📱 Páginas del Frontend

| Pantalla | Ruta | Descripción |
|----------|------|-------------|
| **Login** | `/login` | Iniciar sesión |
| **Registro** | `/register` | Crear cuenta |
| **Dashboard** | `/dashboard` | Vista general |
| **Ubicaciones** | `/locations` | CRUD de ubicaciones |
| **Consumo** | `/consumption` | Monitoreo en tiempo real |
| **THD** | `/thd` | Monitoreo de distorsión armónica |
| **Gastos** | `/expenses` | Análisis de costos |
| **Perfil** | `/profile` | Datos del usuario |

---

## 🎉 ¡Listo para Usar!

Tu sistema está completamente funcional y listo para impresionar al cliente.

**Características principales:**
- 🔐 Autenticación JWT completa
- 📊 Monitoreo en tiempo real via MQTT
- ⚡ Soporte monofásico y trifásico
- 📈 Monitoreo THD (distorsión armónica)
- 🗑️ Limpieza fácil de base de datos
- 📚 Documentación completa

**¡Disfruta del MVP de Medidores de Luz!** 🚀

---

**Última actualización:** Octubre 2025 - Con soporte completo para THD y limpieza de BD
