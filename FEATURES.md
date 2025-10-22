# Features Documentation

## Core Features

### 1. Prompt Management

#### Create Prompts
- Add new prompts with title, description, category, tags, and full prompt text
- Required fields: title, category, model type, prompt text
- Optional fields: description, tags, notes, favorite status

#### Edit Prompts
- Update any field of existing prompts
- Changes are saved immediately to local SQLite database
- All edits tracked with updatedAt timestamp

#### Delete Prompts
- Remove prompts with confirmation dialog
- Permanent deletion from local database
- No recovery after deletion (backup recommended)

### 2. Search and Discovery

#### Full-Text Search
- Search across multiple fields:
  - Prompt title
  - Description
  - Tags
  - Prompt text content
- Real-time search results
- Case-insensitive matching

#### Category Filtering
- Filter by specific categories
- Dynamic category list based on existing prompts
- "All Categories" option to view everything

#### Favorites System
- Mark important prompts as favorites
- Toggle favorite status with star icon
- Filter to show only favorites
- Visual indicator on cards

#### Tag System
- Add multiple tags (comma-separated)
- Tag-based search and filtering
- Visual tag display on cards
- Helps with organization and discovery

### 3. Data Management

#### Export Functionality
- Export all prompts to JSON format
- Includes metadata:
  - Version number
  - Export timestamp
  - Total prompt count
- Automatic filename with timestamp
- Perfect for backups

#### Import Functionality
- Import prompts from JSON files
- Two modes:
  - **Merge**: Add new prompts, skip existing IDs
  - **Replace**: Clear all data, import fresh
- Validation of import data
- Import success/failure feedback

### 4. User Interface

#### Responsive Design
- Works on desktop, tablet, and mobile
- Grid layout adapts to screen size
- Touch-friendly buttons and controls

#### Card-Based Layout
- Clean, Notion-style cards
- Visual hierarchy with colors
- Quick actions on each card
- Expandable content

#### Modal Form
- Slide-in form for create/edit
- Form validation
- Cancel without saving
- Clear field labels

#### Visual Feedback
- Loading states
- Success/error messages
- Copy confirmation
- Hover effects

### 5. Performance

#### Local-First
- No network requests needed
- Instant search and filtering
- Fast CRUD operations
- Works completely offline

#### Optimized Queries
- Indexed database fields
- Efficient filtering
- Minimal re-renders
- Lazy loading ready

## Feature Details

### Prompt Card Features

Each prompt card displays:
- Title and description
- Category badge
- Model type badge
- Tags with icons
- Prompt text preview (3 lines)
- Personal notes (if any)
- Last updated timestamp
- Action buttons:
  - Copy prompt text
  - Edit prompt
  - Delete prompt
  - Toggle favorite

### Search Features

The search bar searches across:
1. **Title**: Exact and partial matches
2. **Description**: Full content search
3. **Prompt Text**: Search within prompt content
4. **Tags**: Match tag keywords

Search is:
- Case-insensitive
- Real-time (no search button needed)
- Highlights active search in stats

### Filter Features

Available filters:
- **Category Dropdown**: Select specific category
- **Favorites Toggle**: Show only starred prompts
- **Combined Filters**: Search + category + favorites work together

### Export/Import Details

**Export Format:**
```json
{
  "version": "1.0",
  "exportDate": "2024-01-15T10:30:00.000Z",
  "promptCount": 25,
  "prompts": [...]
}
```

**Import Modes:**
- **Merge Mode**: Safe, won't delete existing data
- **Replace Mode**: Complete database replacement

## Upcoming Features (Ideas)

Potential enhancements for the future:

- [ ] Dark mode support
- [ ] Custom categories (user-defined)
- [ ] Prompt templates
- [ ] Version history for prompts
- [ ] Duplicate prompt functionality
- [ ] Bulk operations (delete, export selected)
- [ ] Advanced search filters
- [ ] Prompt sharing (export single prompt)
- [ ] Statistics dashboard
- [ ] Keyboard shortcuts
- [ ] Multi-language support
- [ ] Prompt usage tracking
- [ ] Related prompts suggestions
- [ ] Markdown support in descriptions
- [ ] Code syntax highlighting in prompts

## Technical Features

### Database
- SQLite for local storage
- Prisma ORM for type safety
- Automatic migrations
- Indexed fields for performance

### API
- RESTful API routes
- Type-safe request/response
- Error handling
- Input validation

### Frontend
- React Server Components
- Client-side state management
- Optimistic UI updates
- Form validation

### Development
- TypeScript for type safety
- ESLint for code quality
- Hot reload for development
- Production build optimization

---

All features designed for local, offline use with no external dependencies.
