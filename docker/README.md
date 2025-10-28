# 🐳 Docker - Infraestructura

Este directorio contiene la configuración de Docker para los servicios de infraestructura del proyecto.

## 📦 Servicios Incluidos

### PostgreSQL
- **Puerto**: 5432
- **Usuario**: postgres
- **Contraseña**: postgres
- **Base de datos**: medidores_luz

### Mosquitto MQTT Broker
- **Puerto MQTT**: 1883
- **Puerto WebSocket**: 9001
- Configurado para permitir conexiones anónimas (cambiar en producción)

### PgAdmin
- **Puerto**: 5050
- **Email**: admin@medidores.com
- **Contraseña**: admin

## 🚀 Uso

### Iniciar servicios
```bash
cd docker
docker-compose up -d
```

### Ver logs
```bash
docker-compose logs -f
```

### Detener servicios
```bash
docker-compose down
```

### Detener y eliminar volúmenes
```bash
docker-compose down -v
```

## 🔧 Configuración

### Mosquitto
La configuración se encuentra en `mosquitto/config/mosquitto.conf`

Para producción, se recomienda:
1. Deshabilitar conexiones anónimas
2. Configurar archivo de contraseñas
3. Configurar ACL (Access Control List)

## 📊 Acceso a PgAdmin

1. Abrir http://localhost:5050
2. Login con las credenciales configuradas
3. Agregar servidor:
   - Host: postgres
   - Puerto: 5432
   - Usuario: postgres
   - Contraseña: postgres


