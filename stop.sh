#!/bin/bash

# Script para detener todos los servicios
# Autor: Sistema de Gestión de Medidores

echo "🛑 Deteniendo servicios del MVP de Medidores de Luz..."
echo ""

cd docker
docker-compose down

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Servicios detenidos correctamente"
    echo ""
    echo "💡 Nota: Los datos de la base de datos se mantienen."
    echo "   Para eliminar también los datos: docker-compose down -v"
else
    echo ""
    echo "❌ Error al detener los servicios"
    exit 1
fi

echo ""



