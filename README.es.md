# Checkealo

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=3ECF8E)

Aplicación móvil enfocada en la gestión y seguimiento inteligente de alimentos filtrados según condiciones de salud del usuario.

> Proyecto originalmente desarrollado como MVP colaborativo.  
> Actualmente evolucionando y mantenido de forma independiente por Andrés Olivera.

## Preview

| Crear/Cuenta | Inicio/sesión | Home/Historial | Scann/warning | Scann/No recomendado | Scann / Recomendado | Perfil | Edición de perfil |
|------|------|------|------|------|------|------|------|
| ![Crear/Cuenta](/docs/Creación-de-cuenta.jpeg) | ![Inicio/sesión](/docs/Inicio-de-sesión.jpeg) | ![Home/Historial](/docs/Historial.jpeg) | ![Scann/warning](/docs/Atención-Duda.jpeg) | ![Scann/No recomendado](/docs/No-recomendado.jpeg) | ![Scann / Recomendado](/docs/Producto-apto.jpeg) | ![Perfil](/docs/Perfil.jpeg) | ![Edición de perfil](/docs/Edición.jpeg) |


## Características

- Autenticación de usuarios
- Gestión de condiciones de salud
- Perfil personalizable
- Persistencia con Supabase
- Navegación mobile con Expo Router
- Arquitectura escalable basada en componentes
- Integración backend en tiempo real

## Stack de tecnología

- React Native
- Expo
- TypeScript
- Supabase
- Expo Router
- Context API
- Git & GitHub

## Arquitectura

- Arquitectura modular escalable
- Separación entre lógica, UI y acceso a datos
- Separación por hooks/services/components
- Integración desacoplada con Supabase
- Componentes reutilizables
- Manejo centralizado de lógica de negocio

## Database Schema

La aplicación utiliza una estructura relacional en Supabase para gestionar usuarios, estados de salud e historial de escaneos.

![Database Schema](/docs/database-schema.png)

## Estructura del proyecto

```text
Checkealo/
├── assets/                    
│
├── docs/                      # Capturas
│
├── src/
│   ├── app/                   # Rutas y pantallas (Expo Router)
│   │   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   │
│   ├── components/
│   │   └── ui/                # Componentes reutilizables
│   │
│   ├── features/              
│   │
│   ├── hooks/                 # Custom hooks
│   │
│   ├── lib/                   # Configuración y utilidades base
│   │
│   ├── mocks/                 # Datos mockeados para desarrollo
│   │
│   ├── services/              # APIs y servicios externos
│   │
│   ├── store/                 # Estado global
│   │
│   ├── styles/                # Estilos globales
│   │
│   ├── types/                 # Definiciones TypeScript
│   │
│   └── utils/                 # Funciones auxiliares
│
├── .env
├── .eslintrc.cjs
├── package.json
├── README.es.md
└── README.md
```

La aplicación utiliza una arquitectura modular orientada a escalabilidad y reutilización de componentes.

## Contribuciones principales

- Integración con Supabase
- Arquitectura de navegación
- Sistema de perfiles
- Refactorización de componentes reutilizables

## Instalación

```bash

git clone <repo>
cd checkealo
npm install
npx expo start
```

## Variables de entorno

Crea un archivo `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_KEY=your_supabase_key
```
Crea tu propio proyecto de Supabase y añade las credenciales en `.env`.


## Créditos

MVP se desarrolló originalmente en colaboración como parte de un proyecto académico.

Equipo de desarrollo:
- Eliana Ricci
- Lucas Hood
- Andrés Olivera

Desarrollo y mantenimiento independiente actual:
- Andrés Olivera