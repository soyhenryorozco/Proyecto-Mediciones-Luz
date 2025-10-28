#!/bin/bash

# Script de inicio rápido para el MVP de Medidores de Luz
# Autor: Sistema de Gestión de Medidores

echo "🚀 Iniciando MVP de Medidores de Luz..."
echo ""

# Verificar que Docker esté corriendo
if ! docker info > /dev/null 2>&1; then
    echo "❌ Error: Docker no está corriendo"
    echo "Por favor, inicia Docker Desktop y vuelve a intentar"
    exit 1
fi

echo "✅ Docker está corriendo"
echo ""

# Iniciar servicios de Docker
echo "📦 Iniciando servicios de Docker (PostgreSQL, MQTT, PgAdmin)..."
cd docker
docker-compose up -d

if [ $? -eq 0 ]; then
    echo "✅ Servicios Docker iniciados correctamente"
else
    echo "❌ Error al iniciar servicios Docker"
    exit 1
fi

echo ""
echo "⏳ Esperando 5 segundos para que los servicios estén listos..."
sleep 5

echo ""
echo "📊 Estado de los servicios:"
docker-compose ps

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Servicios iniciados correctamente!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📍 URLs de los servicios:"
echo "   • PostgreSQL:  localhost:5432"
echo "   • MQTT Broker: localhost:1883"
echo "   • PgAdmin:     http://localhost:5050"
echo ""
echo "🎯 Próximos pasos:"
echo ""
echo "   1. Inicia el Backend:"
echo "      cd backend"
echo "      npm install"
echo "      npm run start:dev"
echo ""
echo "   2. En otra terminal, inicia el Frontend:"
echo "      cd frontend"
echo "      npm install"
echo "      npm run dev"
echo ""
echo "   3. Abre tu navegador en: http://localhost:3001"
echo ""
echo "📚 Documentación: Ver SETUP.md para más detalles"
echo ""
echo "🛑 Para detener los servicios: cd docker && docker-compose down"
echo ""



