#!/bin/bash

# 🗑️ Script para Limpiar Base de Datos - MVP Medidores de Luz
# Este script limpia todos los datos de la base de datos para pruebas desde cero

echo "🗑️ Limpiando Base de Datos del MVP..."

# Verificar que Docker esté corriendo
if ! docker ps > /dev/null 2>&1; then
    echo "❌ Docker no está corriendo. Inicia Docker Desktop primero."
    exit 1
fi

# Verificar que el contenedor de PostgreSQL esté corriendo
if ! docker ps | grep -q medidores-postgres; then
    echo "❌ El contenedor de PostgreSQL no está corriendo."
    echo "   Ejecuta: cd docker && docker-compose up -d"
    exit 1
fi

echo "📊 Estado actual de la base de datos:"
echo "----------------------------------------"

# Mostrar conteos actuales
echo "📈 Registros actuales:"
docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
SELECT 
    'Usuarios' as tabla, COUNT(*) as registros FROM users
UNION ALL
SELECT 
    'Ubicaciones' as tabla, COUNT(*) as registros FROM locations
UNION ALL
SELECT 
    'Consumos' as tabla, COUNT(*) as registros FROM consumptions
UNION ALL
SELECT 
    'THD' as tabla, COUNT(*) as registros FROM thd_measurements
UNION ALL
SELECT 
    'Gastos' as tabla, COUNT(*) as registros FROM expenses
UNION ALL
SELECT 
    'Tarifas' as tabla, COUNT(*) as registros FROM tariffs;
"

echo ""
echo "⚠️  ADVERTENCIA: Esto eliminará TODOS los datos de la base de datos"
echo ""
read -p "¿También eliminar usuarios? (y/N): " -n 1 -r
echo ""
ELIMINAR_USUARIOS=$REPLY

read -p "¿Continuar con la limpieza? (y/N): " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Operación cancelada."
    exit 1
fi

echo "🧹 Limpiando datos..."

# Limpiar datos en orden correcto (respetando foreign keys)
if [[ $ELIMINAR_USUARIOS =~ ^[Yy]$ ]]; then
    echo "🗑️ Eliminando usuarios también..."
    docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
    -- Eliminar datos en orden correcto (respetando foreign keys)
    DELETE FROM thd_measurements;
    DELETE FROM consumptions;
    DELETE FROM co2_emissions;
    DELETE FROM expenses;
    DELETE FROM tariffs;
    DELETE FROM locations;
    DELETE FROM users;
    "
else
    echo "👤 Manteniendo usuarios (solo limpiando datos operacionales)..."
    docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
    -- Eliminar datos en orden correcto (respetando foreign keys)
    DELETE FROM thd_measurements;
    DELETE FROM consumptions;
    DELETE FROM co2_emissions;
    DELETE FROM expenses;
    DELETE FROM tariffs;
    DELETE FROM locations;
    "
fi

echo "✅ Base de datos limpiada exitosamente!"

echo ""
echo "📊 Estado después de la limpieza:"
echo "----------------------------------------"

# Mostrar conteos después de la limpieza
docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
SELECT 
    'Usuarios' as tabla, COUNT(*) as registros FROM users
UNION ALL
SELECT 
    'Ubicaciones' as tabla, COUNT(*) as registros FROM locations
UNION ALL
SELECT 
    'Consumos' as tabla, COUNT(*) as registros FROM consumptions
UNION ALL
SELECT 
    'THD' as tabla, COUNT(*) as registros FROM thd_measurements
UNION ALL
SELECT 
    'Gastos' as tabla, COUNT(*) as registros FROM expenses
UNION ALL
SELECT 
    'Tarifas' as tabla, COUNT(*) as registros FROM tariffs;
"

echo ""
echo "🎯 Próximos pasos:"
if [[ $ELIMINAR_USUARIOS =~ ^[Yy]$ ]]; then
    echo "1. Ve a http://localhost:3001"
    echo "2. Registra un nuevo usuario"
    echo "3. Ve a http://localhost:3001/locations"
    echo "4. Crea nuevas ubicaciones"
    echo "5. Usa los comandos MQTT para enviar datos"
else
    echo "1. Ve a http://localhost:3001/locations"
    echo "2. Crea nuevas ubicaciones"
    echo "3. Usa los comandos MQTT para enviar datos"
fi
echo "6. ¡Disfruta de tu demo limpia!"
echo ""
echo "📚 Para comandos MQTT, consulta DOCUMENTACION.md"
echo ""
echo "✨ ¡Base de datos lista para pruebas desde cero!"
