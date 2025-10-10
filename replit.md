# GCash Tracker - Transaction Management Dashboard

## Overview

GCash Tracker is a modern web application for managing personal financial transactions. The application provides a clean, professional dashboard for tracking income and expenses with real-time updates, filtering capabilities, and detailed transaction management. Built with a focus on user experience, it features a Shopify-inspired design aesthetic with both light and dark mode support.

## Recent Changes (October 10, 2025)

- **Removed Settings Page**: Settings page has been removed from the application. Theme toggle is now in the header, and logout is in the sidebar footer.
- **Excel Import/Export**: Added full Excel (.xlsx) import/export functionality on the Transactions page via a dropdown menu using the xlsx library
- **Clear All Data**: Added bulk delete functionality to remove all user transactions with confirmation dialog
- **Data Management Menu**: Consolidated data operations (Export to Excel, Import from Excel, Clear All Data) in a dropdown menu on the Transactions page

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query (React Query)** for server state management and data fetching

**UI Component System**
- **Shadcn UI** components built on Radix UI primitives for accessible, unstyled components
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Class Variance Authority (CVA)** for managing component variants
- Design follows a reference-based approach inspired by Shopify/Unify SaaS dashboards

**State Management Strategy**
- Firebase Auth state managed through React Context (`AuthContext`)
- Real-time transaction data synchronized via Firestore subscriptions
- Local component state for UI interactions (filters, search, dialogs)
- Form state managed by React Hook Form with Zod validation

**Design System**
- Custom color palette defined in CSS variables supporting light/dark themes
- Typography hierarchy using Inter font family for UI and JetBrains Mono for numeric displays
- Consistent spacing and border radius values (9px/6px/3px)
- Elevation system using transparent overlays (`--elevate-1`, `--elevate-2`)

### Backend Architecture

**Server Framework**
- **Express.js** server with TypeScript
- Custom Vite middleware integration for development
- Minimal backend - primary logic handled client-side with Firebase

**API Design**
- RESTful API structure (currently minimal, routes defined in `server/routes.ts`)
- Storage interface abstraction (`IStorage`) allowing for multiple implementations
- In-memory storage implementation (`MemStorage`) as reference/fallback

**Development Setup**
- Separate development and production modes
- Hot module replacement in development via Vite
- Request logging middleware for API routes
- Error handling middleware for graceful error responses

### Data Storage Solutions

**Primary Database: Firebase Firestore**
- **Real-time NoSQL database** for transaction storage
- Collection structure: `transactions` collection with documents containing:
  - `userId`: String (links to Firebase Auth user)
  - `description`: String
  - `amount`: Number
  - `category`: String
  - `type`: Enum ("income" | "expense")
  - `date`: Timestamp
  - `createdAt`: Timestamp

**Data Synchronization**
- Real-time listeners (`onSnapshot`) for live transaction updates
- Optimistic UI updates for better perceived performance
- Transaction service abstraction layer (`transactionService`) for CRUD operations

**Future Database Option: PostgreSQL via Drizzle ORM**
- Drizzle configuration present (`drizzle.config.ts`) for potential PostgreSQL integration
- Schema defined in `shared/schema.ts` with Zod validation
- Neon Database serverless driver configured as dependency
- Currently not active - Firebase Firestore is the primary datastore

### Authentication & Authorization

**Firebase Authentication**
- Email/password authentication strategy
- User session management via `onAuthStateChanged` listener
- Context-based auth state distribution throughout app
- Protected routes requiring authenticated user

**Session Management**
- Firebase handles token refresh automatically
- Auth state persisted in browser via Firebase SDK
- No server-side session storage (stateless backend)

**Security Model**
- Client-side route protection via `useAuth` hook
- Firestore security rules (to be configured) for data access control
- User data scoped by `userId` in all queries

### External Dependencies

**Firebase Platform (Google)**
- **Firebase Authentication**: User registration and login
- **Firebase Firestore**: Real-time database for transactions
- Project: `gcashtrack`
- Configuration managed via environment variables (`VITE_GOOGLE_API_KEY`)

**UI Component Libraries**
- **Radix UI**: Accessible component primitives (40+ packages)
- **Lucide React**: Icon library
- **Recharts**: Charting library for analytics visualizations (Bar, Line, Pie charts)
- **SweetAlert2**: Modal dialogs for confirmations
- **xlsx (SheetJS)**: Excel file reading and writing for data import/export

**Development Tools**
- **Replit Platform**: Development environment with custom plugins
  - `@replit/vite-plugin-runtime-error-modal`
  - `@replit/vite-plugin-cartographer`
  - `@replit/vite-plugin-dev-banner`

**Form & Validation**
- **React Hook Form**: Form state management
- **Zod**: Schema validation and TypeScript type inference
- **@hookform/resolvers**: Integration between React Hook Form and Zod

**Utility Libraries**
- **date-fns**: Date manipulation and formatting
- **clsx** + **tailwind-merge**: Conditional CSS class management
- **nanoid**: Unique ID generation

**Potential Database Stack (Not Currently Active)**
- **Drizzle ORM**: Type-safe ORM for SQL databases
- **@neondatabase/serverless**: PostgreSQL serverless driver
- **connect-pg-simple**: PostgreSQL session store for Express