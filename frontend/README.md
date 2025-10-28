# Frontend - Sistema de Medidores de Luz

Aplicación web desarrollada con Next.js 14 y React para el monitoreo y gestión de medidores de luz.

## 🚀 Tecnologías

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Recharts** - Gráficas y visualizaciones
- **Axios** - Cliente HTTP
- **React Hook Form** - Manejo de formularios
- **Lucide React** - Iconos

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar en producción
npm start
```

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Para producción, configura en Vercel:
```env
NEXT_PUBLIC_API_URL=https://tu-api-backend.com
```

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── app/              # Páginas con App Router
│   │   ├── dashboard/    # Dashboard principal
│   │   ├── locations/    # Gestión de ubicaciones
│   │   ├── consumption/  # Monitoreo de consumo
│   │   ├── expenses/     # Gestión de gastos
│   │   ├── login/        # Autenticación
│   │   └── register/     # Registro
│   ├── components/       # Componentes reutilizables
│   │   ├── ui/          # Componentes de UI
│   │   ├── layout/      # Layout y navegación
│   │   └── dashboard/   # Componentes específicos
│   ├── contexts/        # Contextos de React
│   ├── services/        # Servicios API
│   ├── lib/             # Utilidades
│   └── types/           # Definiciones TypeScript
├── public/              # Archivos estáticos
└── package.json
```

## 🎨 Características

### Autenticación
- Login con JWT
- Registro de usuarios
- Protección de rutas

### Dashboard
- Vista general del sistema
- Estadísticas en tiempo real
- Sistema híbrido de energía

### Ubicaciones
- CRUD de ubicaciones
- Soporte monofásico y trifásico
- Activar/Desactivar medidores

### Consumo
- Monitoreo en tiempo real
- Gráficas interactivas
- Historial de consumo
- Estadísticas

### Gastos
- Registro de gastos
- Gráficas mensuales
- Estados de pago
- Análisis de costos

## 🚀 Despliegue en Vercel

### Opción 1: Desde GitHub

1. Push tu código a GitHub
2. Importa el repositorio en Vercel
3. Configura las variables de entorno
4. Despliega automáticamente

### Opción 2: CLI de Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login en Vercel
vercel login

# Desplegar
vercel --prod
```

### Variables de Entorno en Vercel

1. Ve a tu proyecto en Vercel
2. Settings > Environment Variables
3. Agrega: `NEXT_PUBLIC_API_URL`

## 📱 Pantallas

- ✅ Autenticación (Login/Registro)
- ✅ Dashboard Principal
- ✅ Gestión de Usuarios
- ✅ Gestión de Ubicaciones
- ✅ Monitoreo de Consumo (Monofásico/Trifásico)
- ✅ Gestión de Gastos
- ✅ Perfil de Usuario
- ✅ Sistema Híbrido (Informativo)

## 🎨 Diseño

La aplicación utiliza un diseño moderno y responsivo con:
- Paleta de colores profesional
- Componentes reutilizables
- Navegación intuitiva
- Gráficas interactivas
- Responsive design

## 📄 Licencia

MIT



