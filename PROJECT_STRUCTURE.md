# Project Structure

Complete file and folder structure of the Prompt Database App.

```
prompt-database-app/
│
├── 📁 app/                          # Next.js App Router directory
│   ├── 📁 api/                      # API routes (serverless functions)
│   │   └── 📁 prompts/
│   │       ├── route.ts             # GET all prompts, POST new prompt
│   │       ├── 📁 [id]/
│   │       │   └── route.ts         # GET, PUT, DELETE by ID
│   │       ├── 📁 categories/
│   │       │   └── route.ts         # GET unique categories
│   │       ├── 📁 export/
│   │       │   └── route.ts         # Export all prompts to JSON
│   │       └── 📁 import/
│   │           └── route.ts         # Import prompts from JSON
│   │
│   ├── globals.css                  # Global styles and Tailwind directives
│   ├── layout.tsx                   # Root layout with metadata
│   └── page.tsx                     # Main application page
│
├── 📁 components/                   # React components
│   ├── FilterBar.tsx                # Category and favorites filter UI
│   ├── PromptCard.tsx               # Individual prompt card component
│   ├── PromptForm.tsx               # Create/edit modal form
│   └── SearchBar.tsx                # Search input with icon
│
├── 📁 lib/                          # Utility libraries
│   └── prisma.ts                    # Prisma client singleton
│
├── 📁 prisma/                       # Database configuration
│   ├── schema.prisma                # Database schema definition
│   ├── seed.ts                      # Database seeding script
│   └── dev.db                       # SQLite database (created after setup)
│
├── 📁 types/                        # TypeScript type definitions
│   └── index.ts                     # Shared types (Prompt, PromptFormData)
│
├── 📄 .env.example                  # Example environment variables
├── 📄 .gitignore                    # Git ignore patterns
├── 📄 FEATURES.md                   # Detailed features documentation
├── 📄 next.config.js                # Next.js configuration
├── 📄 package.json                  # Dependencies and scripts
├── 📄 postcss.config.js             # PostCSS configuration
├── 📄 PROJECT_STRUCTURE.md          # This file
├── 📄 README.md                     # Main documentation
├── 📄 SETUP.md                      # Quick setup guide
├── 📄 tailwind.config.ts            # Tailwind CSS configuration
└── 📄 tsconfig.json                 # TypeScript configuration
```

## Directory Descriptions

### `/app`
Next.js 14 App Router directory containing:
- **API Routes**: Server-side endpoints for data operations
- **Pages**: React components for UI
- **Layouts**: Shared layouts and metadata
- **Styles**: Global CSS and Tailwind

### `/app/api/prompts`
RESTful API endpoints:
- `GET /api/prompts` - Fetch all prompts with optional filters
- `POST /api/prompts` - Create new prompt
- `GET /api/prompts/[id]` - Fetch single prompt
- `PUT /api/prompts/[id]` - Update prompt
- `DELETE /api/prompts/[id]` - Delete prompt
- `GET /api/prompts/categories` - Get unique categories
- `GET /api/prompts/export` - Export data
- `POST /api/prompts/import` - Import data

### `/components`
Reusable React components:
- **PromptCard**: Displays prompt with actions
- **PromptForm**: Modal for create/edit operations
- **SearchBar**: Search input with live filtering
- **FilterBar**: Category and favorite filters

### `/lib`
Utility libraries and helpers:
- **prisma.ts**: Singleton Prisma client for database access

### `/prisma`
Database configuration and management:
- **schema.prisma**: Database schema with Prompt model
- **seed.ts**: Script to populate initial data
- **dev.db**: SQLite database file (local storage)

### `/types`
TypeScript type definitions:
- Prompt interface
- PromptFormData interface
- Shared types across application

## Key Files

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies, scripts, metadata |
| `tsconfig.json` | TypeScript compiler options |
| `next.config.js` | Next.js framework configuration |
| `tailwind.config.ts` | Tailwind CSS customization |
| `postcss.config.js` | PostCSS plugins setup |
| `.gitignore` | Files to exclude from git |

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation |
| `SETUP.md` | Quick setup instructions |
| `FEATURES.md` | Feature descriptions |
| `PROJECT_STRUCTURE.md` | This structure guide |

## File Counts

- **TypeScript/TSX**: 15 files
- **Configuration**: 6 files
- **Documentation**: 4 files
- **Styles**: 1 file
- **Total**: 26 source files

## Generated Directories (Not in Git)

These directories are created during development:

```
├── 📁 node_modules/           # Installed npm packages (gitignored)
├── 📁 .next/                  # Next.js build output (gitignored)
└── 📁 prisma/dev.db           # SQLite database (gitignored)
```

## Import Path Aliases

The project uses TypeScript path aliases:

```typescript
@/*  →  /  (project root)
```

Example:
```typescript
import { Prompt } from '@/types'
import { prisma } from '@/lib/prisma'
import SearchBar from '@/components/SearchBar'
```

## Data Flow

```
User Interaction
      ↓
React Components (app/page.tsx)
      ↓
API Routes (app/api/prompts/*.ts)
      ↓
Prisma Client (lib/prisma.ts)
      ↓
SQLite Database (prisma/dev.db)
```

## Build Process

```
Source Files (.tsx, .ts)
      ↓
TypeScript Compilation
      ↓
Next.js App Router Build
      ↓
Tailwind CSS Processing
      ↓
Optimized Production Bundle
```

---

This structure keeps the codebase organized, maintainable, and easy to navigate.
