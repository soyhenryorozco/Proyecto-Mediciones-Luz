'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Location } from '@/types';
import { locationsService } from '@/services/locations.service';
import { api } from '@/lib/api';
import { Activity, AlertTriangle, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { formatDateTime } from '@/lib/utils';

interface THDMeasurement {
  id: string;
  locationId: string;
  thdVoltageL1?: number;
  thdVoltageL2?: number;
  thdVoltageL3?: number;
  thdCurrentL1?: number;
  thdCurrentL2?: number;
  thdCurrentL3?: number;
  thdVoltage?: number;
  thdCurrent?: number;
  thdVoltageAvg?: number;
  thdCurrentAvg?: number;
  timestamp: string;
}

export default function THDPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [measurements, setMeasurements] = useState<THDMeasurement[]>([]);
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
      loadTHDData();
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

  const loadTHDData = async () => {
    try {
      const [measurementsData, statsData] = await Promise.all([
        api.get(`/thd?locationId=${selectedLocation}`),
        api.get(`/thd/location/${selectedLocation}/stats?days=7`),
      ]);
      setMeasurements(measurementsData.data);
      setStats(statsData.data);
    } catch (error) {
      console.error('Error al cargar datos THD:', error);
      setMeasurements([]);
      setStats(null);
    }
  };

  const selectedLocationData = locations.find((l) => l.id === selectedLocation);
  const isMonofasico = selectedLocationData?.meterType === 'monofasico';

  const latest = measurements[0];

  // Preparar datos para gráficas
  const chartData = measurements.slice(0, 20).reverse().map((m) => ({
    timestamp: new Date(m.timestamp).toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    thdVoltage: isMonofasico ? m.thdVoltage : m.thdVoltageAvg,
    thdCurrent: isMonofasico ? m.thdCurrent : m.thdCurrentAvg,
  }));

  const barChartData = !isMonofasico && latest ? [
    { fase: 'L1', voltaje: latest.thdVoltageL1, corriente: latest.thdCurrentL1 },
    { fase: 'L2', voltaje: latest.thdVoltageL2, corriente: latest.thdCurrentL2 },
    { fase: 'L3', voltaje: latest.thdVoltageL3, corriente: latest.thdCurrentL3 },
  ] : [];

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
            <Activity className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay ubicaciones registradas
            </h3>
            <p className="text-gray-600">
              Primero debes crear una ubicación
            </p>
          </div>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">THD - Distorsión Armónica Total</h1>
            <p className="text-gray-600 mt-2">Monitoreo de calidad de energía</p>
          </div>
          <div className="w-64">
            <Select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              options={locations.map((l) => ({ value: l.id, label: l.name }))}
            />
          </div>
        </div>

        {/* Alertas THD */}
        {latest && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <div className="flex">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-medium">Información:</span> Los valores de THD ideales son menores al 5% en voltaje y menores al 10% en corriente según normas IEEE.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Datos Actuales */}
        {latest && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Última Medición</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {isMonofasico ? (
                <>
                  <Card>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">THD Voltaje</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {safeFormatNumber(latest.thdVoltage || 0)}%
                        </p>
                        <p className={`text-sm mt-1 ${(latest.thdVoltage || 0) < 5 ? 'text-green-600' : 'text-red-600'}`}>
                          {(latest.thdVoltage || 0) < 5 ? '✓ Normal' : '⚠ Alto'}
                        </p>
                      </div>
                      <Activity className="h-8 w-8 text-blue-600" />
                    </div>
                  </Card>
                  <Card>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">THD Corriente</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {safeFormatNumber(latest.thdCurrent || 0)}%
                        </p>
                        <p className={`text-sm mt-1 ${(latest.thdCurrent || 0) < 10 ? 'text-green-600' : 'text-red-600'}`}>
                          {(latest.thdCurrent || 0) < 10 ? '✓ Normal' : '⚠ Alto'}
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-600" />
                    </div>
                  </Card>
                </>
              ) : (
                <>
                  <Card>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">THD Voltaje por Fase (%)</p>
                      <div className="space-y-1">
                        <p className="text-sm">L1: {safeFormatNumber(latest.thdVoltageL1 || 0)}</p>
                        <p className="text-sm">L2: {safeFormatNumber(latest.thdVoltageL2 || 0)}</p>
                        <p className="text-sm">L3: {safeFormatNumber(latest.thdVoltageL3 || 0)}</p>
                      </div>
                    </div>
                  </Card>
                  <Card>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">THD Corriente por Fase (%)</p>
                      <div className="space-y-1">
                        <p className="text-sm">L1: {safeFormatNumber(latest.thdCurrentL1 || 0)}</p>
                        <p className="text-sm">L2: {safeFormatNumber(latest.thdCurrentL2 || 0)}</p>
                        <p className="text-sm">L3: {safeFormatNumber(latest.thdCurrentL3 || 0)}</p>
                      </div>
                    </div>
                  </Card>
                  <Card>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">THD Voltaje Promedio</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {safeFormatNumber(latest.thdVoltageAvg || 0)}%
                        </p>
                      </div>
                      <Activity className="h-8 w-8 text-blue-600" />
                    </div>
                  </Card>
                  <Card>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">THD Corriente Promedio</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {safeFormatNumber(latest.thdCurrentAvg || 0)}%
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-600" />
                    </div>
                  </Card>
                </>
              )}
            </div>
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
                  <p className="text-sm text-gray-600">THD Voltaje Promedio</p>
                  <p className="text-2xl font-bold">{stats.avgThdVoltage}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">THD Corriente Promedio</p>
                  <p className="text-2xl font-bold">{stats.avgThdCurrent}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">THD Voltaje Máximo</p>
                  <p className="text-2xl font-bold">{stats.maxThdVoltage}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Mediciones</p>
                  <p className="text-2xl font-bold">{stats.count}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Gráfica de Tendencia */}
        {chartData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Tendencia THD (Últimas 20 mediciones)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="timestamp" />
                  <YAxis label={{ value: 'THD (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="thdVoltage" stroke="#3b82f6" name="THD Voltaje (%)" />
                  <Line type="monotone" dataKey="thdCurrent" stroke="#10b981" name="THD Corriente (%)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Gráfica por Fase (Trifásico) */}
        {!isMonofasico && barChartData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>THD por Fase</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="fase" />
                  <YAxis label={{ value: 'THD (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="voltaje" fill="#3b82f6" name="THD Voltaje (%)" />
                  <Bar dataKey="corriente" fill="#10b981" name="THD Corriente (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Historial */}
        <Card>
          <CardHeader>
            <CardTitle>Historial de Mediciones</CardTitle>
          </CardHeader>
          <CardContent>
            {measurements.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No hay mediciones THD</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4">Fecha/Hora</th>
                      {isMonofasico ? (
                        <>
                          <th className="text-left py-2 px-4">THD Voltaje (%)</th>
                          <th className="text-left py-2 px-4">THD Corriente (%)</th>
                        </>
                      ) : (
                        <>
                          <th className="text-left py-2 px-4">THD V Promedio (%)</th>
                          <th className="text-left py-2 px-4">THD I Promedio (%)</th>
                        </>
                      )}
                      <th className="text-left py-2 px-4">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {measurements.slice(0, 10).map((m) => {
                      const thdV = isMonofasico ? m.thdVoltage : m.thdVoltageAvg;
                      const thdI = isMonofasico ? m.thdCurrent : m.thdCurrentAvg;
                      const isVoltageOk = (thdV || 0) < 5;
                      const isCurrentOk = (thdI || 0) < 10;

                      return (
                        <tr key={m.id} className="border-b hover:bg-gray-50">
                          <td className="py-2 px-4">{formatDateTime(m.timestamp)}</td>
                          <td className="py-2 px-4">{safeFormatNumber(thdV || 0)}</td>
                          <td className="py-2 px-4">{safeFormatNumber(thdI || 0)}</td>
                          <td className="py-2 px-4">
                            {isVoltageOk && isCurrentOk ? (
                              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                ✓ Normal
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                                ⚠ Alto
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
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



