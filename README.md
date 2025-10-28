# ⚡ MVP Sistema de Medidores de Luz

Sistema completo para monitoreo y gestión de medidores de luz con soporte para medidores monofásicos y trifásicos.

![Stack](https://img.shields.io/badge/Stack-NestJS%20%7C%20Next.js%20%7C%20PostgreSQL%20%7C%20MQTT-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Características Principales

- 🔐 **Autenticación JWT** - Sistema seguro de login y registro
- 👥 **Gestión de Usuarios** - Control de acceso por roles
- 📍 **Ubicaciones** - Administra múltiples medidores
- ⚡ **Consumo en Tiempo Real** - Monitoreo vía MQTT
- 📈 **Monitoreo THD** - Distorsión armónica total
- 💰 **Gestión de Gastos** - Análisis de costos de energía
- 📊 **Dashboards Interactivos** - Gráficas y estadísticas
- 🔌 **Soporte Monofásico y Trifásico** - Ambos tipos de medidores

## 🚀 Inicio Rápido

### Requisitos Previos
- Node.js 18+
- Docker Desktop
- Git

### Instalación en 3 Pasos

#### 1️⃣ Iniciar Servicios Docker
```bash
cd docker
docker-compose up -d
```

#### 2️⃣ Configurar Backend
```bash
cd backend
npm install
npm run start:dev
```
→ Backend en http://localhost:3000

#### 3️⃣ Configurar Frontend
```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
npm run dev
```
→ Frontend en http://localhost:3001

### 🎯 Primera Sesión
1. Abre http://localhost:3001
2. Haz clic en "Regístrate"
3. Crea tu cuenta
4. Explora el dashboard

## 📚 Documentación Completa

**Para información detallada, consulta:**
**[📖 DOCUMENTACION.md](./DOCUMENTACION.md)** ⭐

La documentación completa incluye:
- 🏗️ Arquitectura del sistema
- 🛠️ Instalación detallada
- 🗑️ Limpieza de base de datos
- 📡 Protocolo MQTT
- 🎬 Guía de demo para cliente
- 🚀 Despliegue a producción
- 🆘 Troubleshooting
- 📊 API Endpoints

## 🗑️ Limpiar Base de Datos

Para hacer pruebas desde cero:
```bash
./limpiar-base-datos.sh
```

## 📡 MQTT - Enviar Datos

```bash
# Consumo Monofásico
mosquitto_pub -h localhost -t "medidores/{ID}/monofasico" -m '{"locationId":"{ID}","voltage":220,"current":10,"power":2200,"energy":100,"powerFactor":0.95}'

# THD
mosquitto_pub -h localhost -t "medidores/{ID}/thd" -m '{"locationId":"{ID}","thdVoltage":2.5,"thdCurrent":3.1}'
```

## 🛑 Detener Todo
```bash
./stop.sh
```

## 📊 URLs Importantes

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **API Docs**: http://localhost:3000/api/docs
- **PgAdmin**: http://localhost:5050

## 🎉 ¡Listo!

Tu sistema está corriendo. Disfruta del MVP de Medidores de Luz.

---

**📖 [Ver documentación completa](./DOCUMENTACION.md)** para más detalles.