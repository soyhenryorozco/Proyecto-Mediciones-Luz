#!/bin/bash

# Script para generar datos de demo automáticamente
# Uso: ./generar-datos-demo.sh

echo "🎬 Generando datos de demo para el MVP..."
echo ""

# Verificar que los servicios estén corriendo
if ! curl -s http://localhost:3000/api/docs > /dev/null; then
    echo "❌ Error: El backend no está corriendo en localhost:3000"
    echo "   Ejecuta: cd backend && npm run start:dev"
    exit 1
fi

echo "✅ Backend está corriendo"
echo ""

# Pedir IDs de ubicaciones
echo "📝 Necesito los IDs de las ubicaciones que creaste."
echo ""
echo "Para obtenerlos, ejecuta en otra terminal:"
echo '   docker exec medidores-postgres psql -U postgres -d medidores_luz -c "SELECT id, name FROM locations;"'
echo ""

read -p "ID de ubicación MONOFÁSICA: " MONO_ID
read -p "ID de ubicación TRIFÁSICA (Enter para omitir): " TRI_ID

echo ""
echo "🚀 Generando datos..."
echo ""

# Contador de datos enviados
SENT=0

# Generar datos de consumo monofásico
if [ ! -z "$MONO_ID" ]; then
    echo "📊 Enviando datos de consumo monofásico..."
    
    for i in {1..5}; do
        VOLTAGE=$((215 + RANDOM % 10))
        CURRENT=$((8 + RANDOM % 5))
        POWER=$((VOLTAGE * CURRENT))
        ENERGY=$((95 + RANDOM % 10))
        PF=$(echo "scale=2; 0.90 + ($RANDOM % 10) / 100" | bc)
        
        mosquitto_pub -h localhost -p 1883 \
          -t "medidores/$MONO_ID/monofasico" \
          -m "{\"locationId\":\"$MONO_ID\",\"voltage\":$VOLTAGE,\"current\":$CURRENT,\"power\":$POWER,\"energy\":$ENERGY,\"powerFactor\":$PF}"
        
        echo "   ✓ Registro $i enviado (V:${VOLTAGE}V, I:${CURRENT}A)"
        SENT=$((SENT + 1))
        sleep 1
    done
    
    # Generar datos THD para monofásico
    echo "📊 Enviando datos THD monofásico..."
    
    for i in {1..3}; do
        THD_V=$(echo "scale=1; 2.0 + ($RANDOM % 30) / 10" | bc)
        THD_I=$(echo "scale=1; 4.0 + ($RANDOM % 60) / 10" | bc)
        
        mosquitto_pub -h localhost -p 1883 \
          -t "medidores/$MONO_ID/thd" \
          -m "{\"locationId\":\"$MONO_ID\",\"thdVoltage\":$THD_V,\"thdCurrent\":$THD_I}"
        
        echo "   ✓ THD $i enviado (V:${THD_V}%, I:${THD_I}%)"
        SENT=$((SENT + 1))
        sleep 1
    done
fi

# Generar datos de consumo trifásico
if [ ! -z "$TRI_ID" ]; then
    echo "📊 Enviando datos de consumo trifásico..."
    
    for i in {1..5}; do
        V1=$((218 + RANDOM % 5))
        V2=$((218 + RANDOM % 5))
        V3=$((218 + RANDOM % 5))
        I1=$((14 + RANDOM % 4))
        I2=$((14 + RANDOM % 4))
        I3=$((14 + RANDOM % 4))
        P1=$((V1 * I1))
        P2=$((V2 * I2))
        P3=$((V3 * I3))
        PT=$((P1 + P2 + P3))
        
        mosquitto_pub -h localhost -p 1883 \
          -t "medidores/$TRI_ID/trifasico" \
          -m "{\"locationId\":\"$TRI_ID\",\"voltageL1\":$V1,\"voltageL2\":$V2,\"voltageL3\":$V3,\"currentL1\":$I1,\"currentL2\":$I2,\"currentL3\":$I3,\"powerL1\":$P1,\"powerL2\":$P2,\"powerL3\":$P3,\"totalPower\":$PT,\"frequency\":60}"
        
        echo "   ✓ Registro $i enviado (Total: ${PT}W)"
        SENT=$((SENT + 1))
        sleep 1
    done
    
    # Generar datos THD para trifásico
    echo "📊 Enviando datos THD trifásico..."
    
    for i in {1..3}; do
        THD_V1=$(echo "scale=1; 2.0 + ($RANDOM % 20) / 10" | bc)
        THD_V2=$(echo "scale=1; 2.0 + ($RANDOM % 20) / 10" | bc)
        THD_V3=$(echo "scale=1; 2.0 + ($RANDOM % 20) / 10" | bc)
        THD_I1=$(echo "scale=1; 4.0 + ($RANDOM % 40) / 10" | bc)
        THD_I2=$(echo "scale=1; 4.0 + ($RANDOM % 40) / 10" | bc)
        THD_I3=$(echo "scale=1; 4.0 + ($RANDOM % 40) / 10" | bc)
        
        mosquitto_pub -h localhost -p 1883 \
          -t "medidores/$TRI_ID/thd" \
          -m "{\"locationId\":\"$TRI_ID\",\"thdVoltageL1\":$THD_V1,\"thdVoltageL2\":$THD_V2,\"thdVoltageL3\":$THD_V3,\"thdCurrentL1\":$THD_I1,\"thdCurrentL2\":$THD_I2,\"thdCurrentL3\":$THD_I3}"
        
        echo "   ✓ THD $i enviado"
        SENT=$((SENT + 1))
        sleep 1
    done
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Generación de datos completada"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 Total de registros enviados: $SENT"
echo ""
echo "🎯 Ahora puedes:"
echo "   1. Ver Consumo:   http://localhost:3001/consumption"
echo "   2. Ver THD:       http://localhost:3001/thd"
echo "   3. Ver Dashboard: http://localhost:3001/dashboard"
echo ""
echo "💡 Tip: Refresca las páginas (F5) para ver los datos actualizados"
echo ""



