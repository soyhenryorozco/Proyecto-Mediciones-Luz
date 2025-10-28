#!/bin/bash

# Script para vaciar la base de datos
# Autor: Sistema de Gestión de Medidores

echo "🗑️  Limpiando base de datos..."
echo ""
echo "⚠️  ADVERTENCIA: Esto eliminará TODOS los datos de la base de datos"
echo ""
read -p "¿Estás seguro? (escribe 'SI' para confirmar): " confirm

if [ "$confirm" != "SI" ]; then
    echo "❌ Operación cancelada"
    exit 1
fi

echo ""
echo "📊 Contando registros actuales..."
docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
SELECT 'users' as tabla, COUNT(*) as registros FROM users
UNION ALL
SELECT 'locations', COUNT(*) FROM locations
UNION ALL
SELECT 'consumptions', COUNT(*) FROM consumptions
UNION ALL
SELECT 'expenses', COUNT(*) FROM expenses;
"

echo ""
echo "🗑️  Vaciando tablas..."
docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
TRUNCATE TABLE consumptions, expenses, locations, users CASCADE;
"

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Base de datos vaciada exitosamente"
    echo ""
    echo "📊 Verificando..."
    docker exec medidores-postgres psql -U postgres -d medidores_luz -c "
    SELECT 'users' as tabla, COUNT(*) as registros FROM users
    UNION ALL
    SELECT 'locations', COUNT(*) FROM locations
    UNION ALL
    SELECT 'consumptions', COUNT(*) FROM consumptions
    UNION ALL
    SELECT 'expenses', COUNT(*) FROM expenses;
    "
    echo ""
    echo "✅ Todas las tablas están vacías"
    echo ""
    echo "💡 Tip: Ahora puedes crear nuevos usuarios en: http://localhost:3001/register"
else
    echo ""
    echo "❌ Error al vaciar la base de datos"
    exit 1
fi

echo ""



