# Arnavutköy Municipality Employee Satisfaction Report

## Overview

This is a professional employee satisfaction and well-being survey report application for Arnavutköy Municipality (Arnavutköy Belediyesi). The application generates a comprehensive, print-optimized report displaying survey results from 1470 municipal employees out of a total workforce of 2125. The report features statistical data visualizations, department-level breakdowns, and key metrics presented in a formal, institutional style suitable for government/municipal reporting.

The application is built as a single-page report viewer with a focus on presenting complex survey data in a clear, professional format optimized for both screen viewing and A4 printing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- React Query (TanStack Query) for data state management

**UI Component Library:**
- Shadcn/ui (New York style variant) - A collection of Radix UI-based accessible components
- Tailwind CSS for utility-first styling with custom design system
- Custom component layer built on top of Shadcn primitives for report-specific elements

**Design System:**
- Professional government/corporate report aesthetic inspired by consulting firm presentations
- Custom color palette: Primary blues (#1E40AF, #3B82F6), Success green (#10B981), Warning amber (#F59E0B), Danger red (#EF4444)
- Typography: Inter and Poppins font families for clean, professional hierarchy
- Print-optimized layout with A4-friendly dimensions and proper page breaks
- Custom hover/elevation effects for interactive elements

**Component Architecture:**
- Presentation components for report sections (KeyMetricsCard, DataTable, ScoreDisplay, etc.)
- Layout components (ContentSection, SectionTitle, ReportHeader)
- Reusable UI primitives from Shadcn (Button, Card, Badge, etc.)
- Example components provided for documentation purposes

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- Custom middleware for request logging and JSON body parsing
- Vite middleware integration for development hot-module replacement

**Development vs Production:**
- Development mode uses Vite dev server with HMR
- Production build bundles both frontend (via Vite) and backend (via esbuild)
- Replit-specific plugins for error overlays and development banners

**Routing:**
- Minimal API surface - currently configured for future expansion
- Main route serves the React SPA
- API routes prefixed with `/api` for future backend endpoints

**Data Storage:**
- In-memory storage implementation (MemStorage class) with CRUD interface
- Designed for easy swap to persistent storage (database) later
- Currently implements basic user management (likely for future authentication)

### External Dependencies

**Database (Configured but Not Active):**
- Drizzle ORM configured with PostgreSQL dialect
- Neon Database serverless driver (@neondatabase/serverless) for connection
- Database schema defined but minimal (only users table)
- Migration system in place via drizzle-kit

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components (accordion, dialog, dropdown, select, etc.)
- Embla Carousel for potential carousel functionality
- Lucide React for consistent icon set
- CMDK for command palette components

**Form & Validation:**
- React Hook Form with Hookform Resolvers for form state management
- Zod for schema validation
- Drizzle-Zod for database schema validation integration

**Utilities:**
- class-variance-authority (CVA) for variant-based component styling
- clsx and tailwind-merge for className management
- date-fns for date manipulation

**Development Tools:**
- Replit-specific Vite plugins (runtime error modal, cartographer, dev banner)
- TypeScript with strict mode enabled
- PostCSS with Tailwind and Autoprefixer

### Key Architectural Decisions

**Static Report vs Dynamic Data:**
- Current implementation uses hardcoded survey data embedded in the Report component
- Chosen for simplicity and immediate deployment without database setup
- Architecture supports future migration to API-driven data (React Query already configured)
- Rationale: Allows focusing on presentation quality and print optimization first

**Single-Page Report Format:**
- Entire report rendered as one continuous page rather than multi-page navigation
- Print styles handle pagination automatically via CSS
- Pros: Simpler user experience, better for printing/PDF export
- Cons: All data loads at once (acceptable given static dataset size)

**Component-Based Report Sections:**
- Highly modular component structure (KeyMetricsCard, DataTable, ProgressBar, etc.)
- Each visualization type is a reusable component
- Allows easy addition of new report sections or metrics
- Example components provided for reference/documentation

**Tailwind CSS with Custom Design System:**
- Extended Tailwind config with custom colors, border radii, and CSS variables
- HSL-based color system for theme flexibility (prepared for dark mode if needed)
- Custom utility classes for hover/active states (hover-elevate, active-elevate-2)
- Rationale: Balance between design consistency and development speed

**Print Optimization Strategy:**
- CSS @page rules for A4 sizing and margins
- print-color-adjust: exact for accurate color rendering
- Conditional rendering via .no-print class
- Page break utilities for section separation
- Ensures professional appearance in PDF exports and physical prints

**Prepared for Database but Not Required:**
- Drizzle ORM and PostgreSQL configuration present
- Storage abstraction layer (IStorage interface)
- Currently using in-memory implementation
- Rationale: Easy to add database later without major refactoring, but not blocking initial deployment

**Replit Development Environment:**
- Vite plugins specifically for Replit integration
- Environment-aware plugin loading (only in development on Replit)
- Custom error overlays and development tools
- Rationale: Optimized developer experience in Replit environment