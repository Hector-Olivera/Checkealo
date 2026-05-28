# Checkealo

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=3ECF8E)

Mobile application focused on intelligent food management and tracking based on the user's health conditions.

> Originally developed as a collaborative MVP project.  
> Currently evolving and independently maintained by Andrés Olivera.

## Preview

| Sign Up | Login | Home / History | Scan / Warning | Scan / Not Recommended | Scan / Recommended | Profile | Edit Profile |
|------|------|------|------|------|------|------|------|
| ![Sign Up](/docs/Creación-de-cuenta.jpeg) | ![Login](/docs/Inicio-de-sesión.jpeg) | ![History](/docs/Historial.jpeg) | ![Warning](/docs/Atención-Duda.jpeg) | ![Not Recommended](/docs/No-recomendado.jpeg) | ![Recommended](/docs/Producto-apto.jpeg) | ![Profile](/docs/Perfil.jpeg) | ![Edit Profile](/docs/Edición.jpeg) |

## Features

- User authentication
- Health condition management
- Customizable user profile
- Supabase persistence
- Mobile navigation with Expo Router
- Scalable component-based architecture
- Real-time backend integration

## Tech Stack

- React Native
- Expo
- TypeScript
- Supabase
- Expo Router
- Context API
- Git & GitHub

## Architecture

- Scalable modular architecture
- Separation of logic, UI, and data access
- Separation by hooks/services/components
- Decoupled integration with Supabase
- Reusable components
- Centralized management of business logic

## Database Schema

The application uses a relational structure in Supabase to manage users, health conditions, and scan history.

![Database Schema](/docs/database-schema.png)


## Project Structure

```text
Checkealo/
├── assets/
│
├── docs/                      # Screenshots
│
├── src/
│   ├── app/                   # Routes and screens (Expo Router)
│   │   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   │
│   ├── components/
│   │   └── ui/                # Reusable UI components
│   │
│   ├── features/
│   │
│   ├── hooks/                 # Custom hooks
│   │
│   ├── lib/                   # Core configuration and utilities
│   │
│   ├── mocks/                 # Mocked development data
│   │
│   ├── services/              # APIs and external services
│   │
│   ├── store/                 # Global state
│   │
│   ├── styles/                # Global styles
│   │
│   ├── types/                 # TypeScript definitions
│   │
│   └── utils/                 # Helper functions
│
├── .env
├── .eslintrc.cjs
├── package.json
├── README.es.md
└── README.md
```

The application follows a modular architecture focused on scalability and component reusability.

## Main Contributions

- Supabase integration
- Navigation architecture
- User profile system
- Reusable component refactoring

## Installation

```bash
git clone <repository>
cd checkealo
npm install
npx expo start
```

## Environment Variables

Create a `.env` file:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_KEY=your_supabase_key
```
Create your own Supabase project and add credentials in `.env`.

## Credits

The MVP was originally developed collaboratively as part of an academic project.

Development team:
- Eliana Ricci
- Lucas Hood
- Andrés Olivera

Current independent development and maintenance:
- Andrés Olivera