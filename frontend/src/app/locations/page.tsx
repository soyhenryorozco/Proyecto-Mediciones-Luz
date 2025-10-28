'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Location } from '@/types';
import { locationsService } from '@/services/locations.service';
import { useAuth } from '@/contexts/AuthContext';
import { useForm } from 'react-hook-form';
import { MapPin, Plus, Edit, Trash2, Power } from 'lucide-react';

export default function LocationsPage() {
  const { user } = useAuth();
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<Partial<Location>>();

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    try {
      const data = await locationsService.getAll();
      setLocations(data);
    } catch (error) {
      console.error('Error al cargar ubicaciones:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: Partial<Location>) => {
    try {
      if (editingLocation) {
        await locationsService.update(editingLocation.id, data);
      } else {
        await locationsService.create({ ...data, userId: user!.id });
      }
      setShowForm(false);
      setEditingLocation(null);
      reset();
      loadLocations();
    } catch (error) {
      console.error('Error al guardar ubicación:', error);
    }
  };

  const handleEdit = (location: Location) => {
    setEditingLocation(location);
    Object.keys(location).forEach((key) => {
      setValue(key as any, (location as any)[key]);
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta ubicación?')) {
      try {
        await locationsService.delete(id);
        loadLocations();
      } catch (error) {
        console.error('Error al eliminar ubicación:', error);
      }
    }
  };

  const handleToggleActive = async (id: string) => {
    try {
      await locationsService.toggleActive(id);
      loadLocations();
    } catch (error) {
      console.error('Error al cambiar estado:', error);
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Ubicaciones</h1>
            <p className="text-gray-600 mt-2">Gestiona las ubicaciones de tus medidores</p>
          </div>
          <Button
            onClick={() => {
              setShowForm(!showForm);
              setEditingLocation(null);
              reset();
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Nueva Ubicación
          </Button>
        </div>

        {/* Formulario */}
        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>
                {editingLocation ? 'Editar Ubicación' : 'Nueva Ubicación'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Nombre" {...register('name', { required: true })} />
                  <Select
                    label="Tipo de Medidor"
                    options={[
                      { value: 'monofasico', label: 'Monofásico' },
                      { value: 'trifasico', label: 'Trifásico' },
                    ]}
                    {...register('meterType', { required: true })}
                  />
                  <Input label="Dirección" {...register('address', { required: true })} />
                  <Input label="Ciudad" {...register('city')} />
                  <Input label="Estado" {...register('state')} />
                  <Input label="Código Postal" {...register('postalCode')} />
                  <Input label="No. Serie del Medidor" {...register('meterSerialNumber')} />
                </div>
                <Input label="Descripción" {...register('description')} />
                <div className="flex gap-4">
                  <Button type="submit">
                    {editingLocation ? 'Actualizar' : 'Crear'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowForm(false);
                      setEditingLocation(null);
                      reset();
                    }}
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Lista de Ubicaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <Card key={location.id}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-primary-600 mr-2" />
                  <h3 className="font-semibold text-lg">{location.name}</h3>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleActive(location.id)}
                    className="text-gray-600 hover:text-primary-600"
                  >
                    <Power className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(location)}
                    className="text-gray-600 hover:text-primary-600"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(location.id)}
                    className="text-gray-600 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600">{location.address}</p>
                {location.city && (
                  <p className="text-gray-600">
                    {location.city}, {location.state}
                  </p>
                )}
                <div className="flex gap-2 mt-3">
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
                    className={`inline-block px-2 py-1 text-xs rounded-full ${
                      location.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {location.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {locations.length === 0 && !showForm && (
          <Card>
            <div className="text-center py-12">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No hay ubicaciones registradas
              </h3>
              <p className="text-gray-600 mb-4">
                Comienza agregando tu primera ubicación
              </p>
              <Button onClick={() => setShowForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Crear Primera Ubicación
              </Button>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}



