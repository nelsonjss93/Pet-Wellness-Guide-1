# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Applications

### PawGuide — Pet Health Guidance Platform
- **Location**: `artifacts/pet-health/`
- **Type**: React + Vite (frontend-only, no backend)
- **Preview**: `/` (root)
- **Description**: A pet health consultation demo where users enter their pet's info and symptoms, go through a guided follow-up Q&A, see partial results (possible causes + risk level) for free, then unlock full recommendations via a simulated paywall.
- **Features**:
  - Multi-step wizard with animated transitions (framer-motion)
  - Pet info collection (name, type, symptoms)
  - Follow-up questions with chat-like UX
  - Keyword-based symptom categorization (skin, digestive, mobility, respiratory, general)
  - Risk level assessment (low/medium/high)
  - Simulated paywall with premium unlock flow
  - Full recommendation with actionable guidance
  - All state managed in-memory (no database)
  - Responsive, mobile-friendly design

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
