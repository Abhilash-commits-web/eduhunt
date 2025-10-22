# Prompt Database App

A fully local, offline-first web application for organizing, searching, and managing AI prompts. Built with Next.js 14, TypeScript, Prisma ORM, and SQLite - no external APIs or cloud services required.

## Features

- **Complete Local Storage**: All data stored locally in SQLite database
- **CRUD Operations**: Create, read, update, and delete prompts
- **Advanced Search**: Full-text search across titles, descriptions, and prompt content
- **Category Filtering**: Organize prompts by categories
- **Tag System**: Multi-tag support for better organization
- **Favorites**: Mark important prompts as favorites
- **Export/Import**: Backup and restore prompts as JSON files
- **Responsive UI**: Clean, Notion-style card interface
- **No Internet Required**: Runs completely offline

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (via Prisma ORM)
- **Icons**: Lucide React

## Project Structure

```
prompt-database-app/
├── app/
│   ├── api/
│   │   └── prompts/
│   │       ├── route.ts              # GET all, POST new prompt
│   │       ├── [id]/
│   │       │   └── route.ts          # GET, PUT, DELETE by ID
│   │       ├── categories/
│   │       │   └── route.ts          # GET unique categories
│   │       ├── export/
│   │       │   └── route.ts          # Export to JSON
│   │       └── import/
│   │           └── route.ts          # Import from JSON
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                      # Main UI page
├── components/
│   ├── FilterBar.tsx                 # Category and favorite filters
│   ├── PromptCard.tsx                # Individual prompt card
│   ├── PromptForm.tsx                # Create/edit modal form
│   └── SearchBar.tsx                 # Search input component
├── lib/
│   └── prisma.ts                     # Prisma client singleton
├── prisma/
│   ├── schema.prisma                 # Database schema
│   ├── seed.ts                       # Seed data script
│   └── dev.db                        # SQLite database (generated)
├── types/
│   └── index.ts                      # TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Database Schema

```prisma
model Prompt {
  id          String   @id @default(cuid())
  title       String
  description String?
  category    String
  tags        String   // Comma-separated values
  modelType   String   // e.g., "GPT-4", "Claude", "Gemini"
  promptText  String   // The actual prompt content
  notes       String?  // Personal notes
  isFavorite  Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([category])
  @@index([isFavorite])
}
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm installed
- Mac/Linux/Windows with terminal access

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Initialize Database

```bash
# Generate Prisma client
npm run prisma:generate

# Create database and tables
npm run prisma:push
```

### Step 3: Seed Sample Data (Optional)

```bash
npm run seed
```

This will populate your database with 8 sample prompts covering various categories.

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Guide

### Creating a Prompt

1. Click the "New Prompt" button in the header
2. Fill in the required fields:
   - **Title**: Name of your prompt
   - **Category**: Choose from predefined categories
   - **Model Type**: Target AI model (GPT-4, Claude, etc.)
   - **Prompt Text**: The actual prompt content
3. Optionally add:
   - Description
   - Tags (comma-separated)
   - Personal notes
   - Mark as favorite
4. Click "Create Prompt"

### Searching and Filtering

- **Search Bar**: Type to search across titles, descriptions, tags, and prompt text
- **Category Filter**: Select a specific category from the dropdown
- **Favorites Filter**: Toggle to show only favorite prompts

### Editing a Prompt

1. Click the "Edit" button on any prompt card
2. Modify the fields as needed
3. Click "Update Prompt"

### Deleting a Prompt

1. Click the "Delete" button on any prompt card
2. Confirm the deletion in the dialog

### Copying Prompt Text

Click the "Copy" button on any prompt card to copy the prompt text to your clipboard.

### Export/Import

**Export:**
1. Click "Export" in the header
2. A JSON file will be downloaded with all your prompts

**Import:**
1. Click "Import" in the header
2. Select a previously exported JSON file
3. Prompts will be merged with existing data (duplicates skipped)

## API Routes

### GET /api/prompts
Get all prompts with optional filters.

**Query Parameters:**
- `search`: Search term
- `category`: Filter by category
- `tag`: Filter by tag
- `favorite`: Filter favorites (true/false)

**Response:** Array of Prompt objects

### POST /api/prompts
Create a new prompt.

**Body:**
```json
{
  "title": "string",
  "description": "string",
  "category": "string",
  "tags": "string",
  "modelType": "string",
  "promptText": "string",
  "notes": "string",
  "isFavorite": boolean
}
```

### GET /api/prompts/[id]
Get a single prompt by ID.

### PUT /api/prompts/[id]
Update a prompt by ID.

### DELETE /api/prompts/[id]
Delete a prompt by ID.

### GET /api/prompts/categories
Get all unique categories.

### GET /api/prompts/export
Export all prompts as JSON.

### POST /api/prompts/import
Import prompts from JSON file.

## Database Management

### View Database in Prisma Studio

```bash
npm run prisma:studio
```

This opens a GUI at [http://localhost:5555](http://localhost:5555) to view and edit database records.

### Reset Database

```bash
# Delete the database
rm prisma/dev.db

# Recreate and reseed
npm run prisma:push
npm run seed
```

## Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Packaging as Desktop App (Electron)

To package this as a standalone desktop application:

### Step 1: Install Electron Dependencies

```bash
npm install --save-dev electron electron-builder concurrently wait-on
```

### Step 2: Create Electron Main File

Create `electron/main.js`:

```javascript
const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  })

  // Load Next.js app
  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:3000')
  } else {
    win.loadFile(path.join(__dirname, '../out/index.html'))
  }
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
```

### Step 3: Update package.json

Add these scripts:

```json
{
  "scripts": {
    "electron:dev": "concurrently \"npm run dev\" \"wait-on http://localhost:3000 && electron electron/main.js\"",
    "electron:build": "next build && next export && electron-builder"
  },
  "build": {
    "appId": "com.promptdb.app",
    "files": ["out/**/*", "electron/**/*", "prisma/**/*"],
    "directories": {
      "buildResources": "assets"
    }
  }
}
```

### Step 4: Run Electron App

```bash
# Development mode
npm run electron:dev

# Build distributable
npm run electron:build
```

This will create a standalone desktop application for your platform.

## Data Location

- **Database**: `prisma/dev.db`
- **Backups**: Downloaded to your browser's default download folder

To backup your data, simply copy the `dev.db` file or use the Export feature.

## Customization

### Adding New Categories

Edit `components/PromptForm.tsx` and add to the `DEFAULT_CATEGORIES` array.

### Adding New Model Types

Edit `components/PromptForm.tsx` and add to the `DEFAULT_MODELS` array.

### Styling

All styles use Tailwind CSS. Customize colors and design in:
- `tailwind.config.ts`: Theme configuration
- `app/globals.css`: Global styles

## Troubleshooting

### Prisma Client Issues

```bash
npm run prisma:generate
```

### Database Locked Error

Close Prisma Studio if running, or check for other processes accessing the database.

### Port 3000 Already in Use

```bash
# Use a different port
PORT=3001 npm run dev
```

## Contributing

This is a personal local tool, but feel free to fork and customize for your needs!

## License

MIT - Free to use and modify.

---

Built with love for organizing AI prompts locally.
