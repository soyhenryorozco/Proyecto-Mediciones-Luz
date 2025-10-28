'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Location } from '@/types';
import { locationsService } from '@/services/locations.service';
import { consumptionService } from '@/services/consumption.service';
import { expensesService } from '@/services/expenses.service';
import { Zap, MapPin, DollarSign, TrendingUp, Leaf } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [stats, setStats] = useState({
    totalLocations: 0,
    activeMeters: 0,
    totalConsumption: 0,
    totalExpenses: 0,
    totalCO2: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const locationsData = await locationsService.getAll();
      setLocations(locationsData);

      const activeMeters = locationsData.filter((l) => l.isActive).length;

      // Calcular CO2 (0.5 kgCO2/kWh × consumo total)
      // Este es un cálculo simplificado, idealmente vendría del backend
      const totalCO2 = 0; // Por ahora en 0, se actualizará con datos reales

      setStats({
        totalLocations: locationsData.length,
        activeMeters,
        totalConsumption: 0,
        totalExpenses: 0,
        totalCO2,
      });
    } catch (error) {
      console.error('Error al cargar datos del dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  const statCards = [
    {
      title: 'Ubicaciones Totales',
      value: stats.totalLocations,
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Medidores Activos',
      value: stats.activeMeters,
      icon: Zap,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Emisiones CO₂ (kg)',
      value: stats.totalCO2.toFixed(2),
      icon: Leaf,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      title: 'Consumo Total (kWh)',
      value: stats.totalConsumption.toFixed(2),
      icon: TrendingUp,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Gastos Totales',
      value: formatCurrency(stats.totalExpenses),
      icon: DollarSign,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Resumen general del sistema de medidores</p>
        </div>

        {/* Info CO2 */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg p-4">
          <div className="flex items-center">
            <Leaf className="h-6 w-6 text-emerald-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-emerald-900">Factor de Emisión CO₂</p>
              <p className="text-xs text-emerald-700">0.5 kgCO₂/kWh según normativa</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <div className="flex items-center">
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Ubicaciones Recientes */}
        <Card>
          <CardHeader>
            <CardTitle>Ubicaciones Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            {locations.length === 0 ? (
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No hay ubicaciones registradas</p>
                <Link
                  href="/locations"
                  className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block"
                >
                  Crear primera ubicación
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {locations.slice(0, 5).map((location) => (
                  <Link
                    key={location.id}
                    href="/locations"
                    className="block p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{location.name}</h4>
                        <p className="text-sm text-gray-600">{location.address}</p>
                        <div className="flex items-center mt-2">
                          <span
                            className={`inline-block px-2 py-1 text-xs rounded-full ${
                              location.meterType === 'trifasico'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {location.meterType === 'trifasico' ? 'Trifásico' : 'Monofásico'}
                          </span>
                          <span
                            className={`ml-2 inline-block px-2 py-1 text-xs rounded-full ${
                              location.isActive
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {location.isActive ? 'Activo' : 'Inactivo'}
                          </span>
                        </div>
                      </div>
                      <Zap className="h-8 w-8 text-gray-400" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Imagen informativa del sistema híbrido */}
        <Card>
          <CardHeader>
            <CardTitle>Sistema Híbrido de Energía</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-lg text-center">
              <Zap className="h-16 w-16 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Información del Sistema Híbrido
              </h3>
              <p className="text-gray-600 mb-4">
                Monitorea tu consumo de energía tanto de la red eléctrica como de fuentes
                renovables. Optimiza tu consumo energético y reduce costos.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Red Eléctrica</h4>
                  <p className="text-sm text-gray-600 mt-2">Suministro principal</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Energía Solar</h4>
                  <p className="text-sm text-gray-600 mt-2">Fuente renovable</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900">Almacenamiento</h4>
                  <p className="text-sm text-gray-600 mt-2">Baterías de respaldo</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

