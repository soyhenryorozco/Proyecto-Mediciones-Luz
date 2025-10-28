'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Location, Expense } from '@/types';
import { locationsService } from '@/services/locations.service';
import { expensesService } from '@/services/expenses.service';
import { useForm } from 'react-hook-form';
import { DollarSign, Plus, Edit, Trash2, BarChart3 } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ExpensesPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset, setValue } = useForm<Partial<Expense>>();

  useEffect(() => {
    loadData();
  }, [selectedLocation]);

  const loadData = async () => {
    try {
      const [locationsData, expensesData] = await Promise.all([
        locationsService.getAll(),
        expensesService.getAll(selectedLocation === 'all' ? undefined : selectedLocation),
      ]);
      setLocations(locationsData);
      setExpenses(expensesData);
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: Partial<Expense>) => {
    try {
      if (editingExpense) {
        await expensesService.update(editingExpense.id, data);
      } else {
        await expensesService.create(data);
      }
      setShowForm(false);
      setEditingExpense(null);
      reset();
      loadData();
    } catch (error) {
      console.error('Error al guardar gasto:', error);
    }
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    Object.keys(expense).forEach((key) => {
      setValue(key as any, (expense as any)[key]);
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar este gasto?')) {
      try {
        await expensesService.delete(id);
        loadData();
      } catch (error) {
        console.error('Error al eliminar gasto:', error);
      }
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await expensesService.updateStatus(id, status);
      loadData();
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    }
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.finalAmount.toString()), 0);
  const pendingExpenses = expenses.filter((e) => e.status === 'pending').length;
  const paidExpenses = expenses.filter((e) => e.status === 'paid').length;

  const monthlyData = expenses.reduce((acc: any[], expense) => {
    const month = new Date(expense.periodEnd).toLocaleDateString('es-MX', { month: 'short' });
    const existing = acc.find((item) => item.month === month);
    if (existing) {
      existing.monto += parseFloat(expense.finalAmount.toString());
    } else {
      acc.push({ month, monto: parseFloat(expense.finalAmount.toString()) });
    }
    return acc;
  }, []);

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
            <h1 className="text-3xl font-bold text-gray-900">Gastos</h1>
            <p className="text-gray-600 mt-2">Gestiona los gastos de energía eléctrica</p>
          </div>
          <div className="flex gap-4">
            <div className="w-64">
              <Select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                options={[
                  { value: 'all', label: 'Todas las ubicaciones' },
                  ...locations.map((l) => ({ value: l.id, label: l.name })),
                ]}
              />
            </div>
            <Button onClick={() => { setShowForm(!showForm); setEditingExpense(null); reset(); }}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Gasto
            </Button>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Gastado</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalExpenses)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pendientes</p>
                <p className="text-2xl font-bold text-gray-900">{pendingExpenses}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-yellow-600" />
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pagados</p>
                <p className="text-2xl font-bold text-gray-900">{paidExpenses}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
          </Card>
        </div>

        {/* Formulario */}
        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>{editingExpense ? 'Editar Gasto' : 'Nuevo Gasto'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Ubicación"
                    options={locations.map((l) => ({ value: l.id, label: l.name }))}
                    {...register('locationId', { required: true })}
                  />
                  <Input
                    label="Energía Consumida (kWh)"
                    type="number"
                    step="0.01"
                    {...register('energyConsumed', { required: true })}
                  />
                  <Input
                    label="Costo por kWh"
                    type="number"
                    step="0.01"
                    {...register('costPerKwh', { required: true })}
                  />
                  <Input
                    label="Costo Total"
                    type="number"
                    step="0.01"
                    {...register('totalCost', { required: true })}
                  />
                  <Input
                    label="Impuestos"
                    type="number"
                    step="0.01"
                    {...register('taxes')}
                  />
                  <Input
                    label="Cargos Adicionales"
                    type="number"
                    step="0.01"
                    {...register('additionalCharges')}
                  />
                  <Input
                    label="Monto Final"
                    type="number"
                    step="0.01"
                    {...register('finalAmount', { required: true })}
                  />
                  <Select
                    label="Estado"
                    options={[
                      { value: 'pending', label: 'Pendiente' },
                      { value: 'paid', label: 'Pagado' },
                      { value: 'overdue', label: 'Vencido' },
                    ]}
                    {...register('status')}
                  />
                  <Input
                    label="Inicio del Período"
                    type="date"
                    {...register('periodStart', { required: true })}
                  />
                  <Input
                    label="Fin del Período"
                    type="date"
                    {...register('periodEnd', { required: true })}
                  />
                </div>
                <Input label="Notas" {...register('notes')} />
                <div className="flex gap-4">
                  <Button type="submit">{editingExpense ? 'Actualizar' : 'Crear'}</Button>
                  <Button type="button" variant="secondary" onClick={() => { setShowForm(false); setEditingExpense(null); reset(); }}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Gráfica */}
        {monthlyData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Gastos por Mes</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend />
                  <Bar dataKey="monto" fill="#3b82f6" name="Monto" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Lista de Gastos */}
        <Card>
          <CardHeader>
            <CardTitle>Historial de Gastos</CardTitle>
          </CardHeader>
          <CardContent>
            {expenses.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No hay gastos registrados</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4">Período</th>
                      <th className="text-left py-2 px-4">Ubicación</th>
                      <th className="text-left py-2 px-4">Consumo (kWh)</th>
                      <th className="text-left py-2 px-4">Monto</th>
                      <th className="text-left py-2 px-4">Estado</th>
                      <th className="text-left py-2 px-4">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((expense) => (
                      <tr key={expense.id} className="border-b hover:bg-gray-50">
                        <td className="py-2 px-4">
                          {formatDate(expense.periodStart)} - {formatDate(expense.periodEnd)}
                        </td>
                        <td className="py-2 px-4">
                          {locations.find((l) => l.id === expense.locationId)?.name}
                        </td>
                        <td className="py-2 px-4">{expense.energyConsumed}</td>
                        <td className="py-2 px-4 font-semibold">
                          {formatCurrency(parseFloat(expense.finalAmount.toString()))}
                        </td>
                        <td className="py-2 px-4">
                          <select
                            value={expense.status}
                            onChange={(e) => handleStatusChange(expense.id, e.target.value)}
                            className={`px-2 py-1 text-xs rounded-full ${
                              expense.status === 'paid'
                                ? 'bg-green-100 text-green-700'
                                : expense.status === 'overdue'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            <option value="pending">Pendiente</option>
                            <option value="paid">Pagado</option>
                            <option value="overdue">Vencido</option>
                          </select>
                        </td>
                        <td className="py-2 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(expense)}
                              className="text-primary-600 hover:text-primary-700"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(expense.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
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



