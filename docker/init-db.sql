-- Script de inicialización de la base de datos
-- Este script se ejecuta automáticamente cuando se crea el contenedor

-- Crear extensiones útiles
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Mensaje de confirmación
DO $$
BEGIN
    RAISE NOTICE 'Base de datos medidores_luz inicializada correctamente';
END $$;


