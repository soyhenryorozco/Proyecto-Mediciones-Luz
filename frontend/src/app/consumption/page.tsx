'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Location, Consumption } from '@/types';
import { locationsService } from '@/services/locations.service';
import { consumptionService } from '@/services/consumption.service';
import { Zap, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatDateTime } from '@/lib/utils';

export default function ConsumptionPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [consumptions, setConsumptions] = useState<Consumption[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Función helper para formatear números de forma segura
  const safeFormatNumber = (value: any, decimals: number = 2): string => {
    const num = parseFloat(value);
    return isNaN(num) ? '0.00' : num.toFixed(decimals);
  };

  useEffect(() => {
    loadLocations();
  }, []);

  useEffect(() => {
    if (selectedLocation) {
      loadConsumptionData();
    }
  }, [selectedLocation]);

  const loadLocations = async () => {
    try {
      const data = await locationsService.getAll();
      setLocations(data);
      if (data.length > 0) {
        setSelectedLocation(data[0].id);
      }
    } catch (error) {
      console.error('Error al cargar ubicaciones:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadConsumptionData = async () => {
    try {
      const [consumptionData, statsData] = await Promise.all([
        consumptionService.getAll({ locationId: selectedLocation }),
        consumptionService.getStats(selectedLocation, 7),
      ]);
      setConsumptions(consumptionData);
      setStats(statsData);
    } catch (error) {
      console.error('Error al cargar datos de consumo:', error);
    }
  };

  const selectedLocationData = locations.find((l) => l.id === selectedLocation);
  const isMonofasico = selectedLocationData?.meterType === 'monofasico';

  const chartData = consumptions.slice(0, 20).reverse().map((c) => ({
    timestamp: new Date(c.timestamp).toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    potencia: isMonofasico ? c.power : c.totalPower,
    energia: c.energy,
  }));

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (locations.length === 0) {
    return (
      <DashboardLayout>
        <Card>
          <div className="text-center py-12">
            <Zap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay ubicaciones registradas
            </h3>
            <p className="text-gray-600">
              Primero debes crear una ubicación para ver el consumo
            </p>
          </div>
        </Card>
      </DashboardLayout>
    );
  }

  const latest = consumptions[0];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Consumo Eléctrico</h1>
            <p className="text-gray-600 mt-2">Monitoreo de consumo en tiempo real</p>
          </div>
          <div className="w-64">
            <Select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              options={locations.map((l) => ({ value: l.id, label: l.name }))}
            />
          </div>
        </div>

        {/* Datos Actuales */}
        {latest && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {isMonofasico ? (
              <>
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Voltaje</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {safeFormatNumber(latest.voltage)} V
                      </p>
                    </div>
                    <Zap className="h-8 w-8 text-yellow-600" />
                  </div>
                </Card>
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Corriente</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {safeFormatNumber(latest.current)} A
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                </Card>
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Potencia</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {safeFormatNumber(latest.power)} W
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </Card>
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Factor de Potencia</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {safeFormatNumber(latest.powerFactor)}
                      </p>
                    </div>
                    <TrendingDown className="h-8 w-8 text-purple-600" />
                  </div>
                </Card>
              </>
            ) : (
              <>
                <Card>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Voltajes (V)</p>
                    <div className="space-y-1">
                      <p className="text-sm">L1: {safeFormatNumber(latest.voltageL1)}</p>
                      <p className="text-sm">L2: {safeFormatNumber(latest.voltageL2)}</p>
                      <p className="text-sm">L3: {safeFormatNumber(latest.voltageL3)}</p>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Corrientes (A)</p>
                    <div className="space-y-1">
                      <p className="text-sm">L1: {safeFormatNumber(latest.currentL1)}</p>
                      <p className="text-sm">L2: {safeFormatNumber(latest.currentL2)}</p>
                      <p className="text-sm">L3: {safeFormatNumber(latest.currentL3)}</p>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Potencias (W)</p>
                    <div className="space-y-1">
                      <p className="text-sm">L1: {safeFormatNumber(latest.powerL1)}</p>
                      <p className="text-sm">L2: {safeFormatNumber(latest.powerL2)}</p>
                      <p className="text-sm">L3: {safeFormatNumber(latest.powerL3)}</p>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Potencia Total</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {safeFormatNumber(latest.totalPower)} W
                      </p>
                    </div>
                    <Zap className="h-8 w-8 text-green-600" />
                  </div>
                </Card>
              </>
            )}
          </div>
        )}

        {/* Estadísticas */}
        {stats && (
          <Card>
            <CardHeader>
              <CardTitle>Estadísticas (Últimos 7 días)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-xl font-bold">{stats.total} kWh</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Promedio</p>
                  <p className="text-xl font-bold">{stats.average} kWh</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Máximo</p>
                  <p className="text-xl font-bold">{stats.max} kWh</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Registros</p>
                  <p className="text-xl font-bold">{stats.count}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Gráfica */}
        {chartData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Historial de Consumo (Últimos 20 registros)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="timestamp" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="potencia"
                    stroke="#3b82f6"
                    name="Potencia (W)"
                  />
                  {isMonofasico && (
                    <Line
                      type="monotone"
                      dataKey="energia"
                      stroke="#10b981"
                      name="Energía (kWh)"
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Historial */}
        <Card>
          <CardHeader>
            <CardTitle>Historial Reciente</CardTitle>
          </CardHeader>
          <CardContent>
            {consumptions.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No hay datos de consumo</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4">Fecha/Hora</th>
                      {isMonofasico ? (
                        <>
                          <th className="text-left py-2 px-4">Voltaje (V)</th>
                          <th className="text-left py-2 px-4">Corriente (A)</th>
                          <th className="text-left py-2 px-4">Potencia (W)</th>
                        </>
                      ) : (
                        <>
                          <th className="text-left py-2 px-4">Potencia Total (W)</th>
                          <th className="text-left py-2 px-4">Frecuencia (Hz)</th>
                        </>
                      )}
                      <th className="text-left py-2 px-4">Fuente</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consumptions.slice(0, 10).map((c) => (
                      <tr key={c.id} className="border-b hover:bg-gray-50">
                        <td className="py-2 px-4">{formatDateTime(c.timestamp)}</td>
                        {isMonofasico ? (
                          <>
                            <td className="py-2 px-4">{safeFormatNumber(c.voltage)}</td>
                            <td className="py-2 px-4">{safeFormatNumber(c.current)}</td>
                            <td className="py-2 px-4">{safeFormatNumber(c.power)}</td>
                          </>
                        ) : (
                          <>
                            <td className="py-2 px-4">{safeFormatNumber(c.totalPower)}</td>
                            <td className="py-2 px-4">{safeFormatNumber(c.frequency)}</td>
                          </>
                        )}
                        <td className="py-2 px-4">
                          <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                            {c.source || 'manual'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}



