# TaskFlow - Claude Code Project Guide

## Project Overview

TaskFlow is a modern Kanban-style task management application built with React, TypeScript, and Tailwind CSS. It features drag-and-drop functionality, local storage persistence, and a beautiful responsive UI with dark/light theme support.

## Technology Stack

### Core Dependencies
- **React 19.2.0** - UI framework
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework

### Key Libraries
- **@dnd-kit** (core, sortable, utilities) - Modern, accessible drag-and-drop
- **lucide-react 0.562.0** - Icon library
- **date-fns 4.1.0** - Date manipulation and formatting

### Development Tools
- **ESLint 9.39.1** - Linting with TypeScript support
- **PostCSS** - CSS processing for Tailwind

## Project Structure

```
src/
├── components/         # React components
│   ├── Board.tsx      # Main kanban board with DnD orchestration
│   ├── Column.tsx     # Individual column (To-Do, In Progress, Done)
│   ├── TaskCard.tsx   # Task card with edit/delete actions
│   ├── AddTaskModal.tsx # Modal for creating/editing tasks
│   ├── Header.tsx     # App header with search and theme toggle
│   └── FilterPanel.tsx # Advanced filtering panel
├── contexts/          # React contexts for global state
│   ├── BoardContext.tsx # Task management state and actions
│   └── ThemeContext.tsx # Theme state (dark/light mode)
├── types/             # TypeScript type definitions
│   └── index.ts       # Core types (Task, Column, etc.)
├── utils/             # Utility functions
│   ├── storage.ts     # LocalStorage helpers
│   └── helpers.ts     # General helper functions
├── App.tsx            # Root component
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind configuration
```

## Key Architectural Patterns

### State Management
- **React Context API** is used for global state management
- `BoardContext` manages tasks, columns, and board operations
- `ThemeContext` manages dark/light theme preference
- Local storage automatically persists all state changes

### Component Hierarchy
```
App
├── ThemeProvider
│   └── BoardProvider
│       ├── Header (search, theme toggle)
│       ├── FilterPanel (filtering UI)
│       └── Board (DnD container)
│           └── Column[] (To-Do, In Progress, Done)
│               └── TaskCard[] (draggable task items)
```

### Drag and Drop
- Uses @dnd-kit library for accessible DnD
- `Board.tsx` contains DnD context and event handlers
- Tasks can be moved between columns and reordered within columns
- Smooth animations and visual feedback

## Data Models

### Task
```typescript
{
  id: string;           // Unique identifier
  name: string;         // Task title
  columnId: string;     // Current column ('todo', 'in-progress', 'done')
  labels: string[];     // Array of label/tag strings
  dueDate?: string;     // ISO date string (optional)
  color?: string;       // Color identifier (optional)
  order: number;        // Position within column
}
```

### Column
```typescript
{
  id: string;           // 'todo', 'in-progress', 'done'
  title: string;        // Display name
  taskIds: string[];    // Ordered array of task IDs
}
```

## Development Guidelines

### Code Style
- Use **functional components** with hooks
- Prefer **TypeScript** strict mode - all types should be explicit
- Use **named exports** for components
- Keep components **focused and single-purpose**
- Extract complex logic into custom hooks or utilities

### Component Conventions
- Props interfaces should be named `{ComponentName}Props`
- Use React.FC type for function components when appropriate
- Handle loading and error states gracefully
- Use Tailwind classes for styling (no CSS modules or styled-components)

### State Updates
- All state changes should go through context actions
- LocalStorage is updated automatically on state changes
- Use functional updates when new state depends on previous state

### Styling
- Use **Tailwind CSS v4** utility classes
- Dark mode: use `dark:` prefix for dark theme styles
- Responsive: use `sm:`, `md:`, `lg:` breakpoint prefixes
- Custom colors are defined in `index.css`

## Common Development Tasks

### Running the App
```bash
npm run dev          # Start development server (port 5173)
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Adding New Features
1. Define types in `src/types/index.ts` if needed
2. Create component in appropriate `src/components/` directory
3. Update context if global state changes required
4. Add localStorage persistence if needed in `utils/storage.ts`
5. Update UI to integrate new feature

### Testing Changes
- Test in both light and dark themes
- Test responsiveness (mobile, tablet, desktop)
- Verify localStorage persistence (refresh page)
- Test drag-and-drop functionality
- Check for TypeScript errors: `npm run build`

## Important Considerations

### LocalStorage
- All data is stored client-side in localStorage
- No backend or API calls
- Data persists across browser sessions
- Storage keys: `taskflow-tasks`, `taskflow-theme`

### Browser Compatibility
- Targets modern browsers (Chrome, Firefox, Safari latest)
- Uses ES modules and modern JavaScript features
- Requires JavaScript enabled

### Performance
- React Context is used efficiently (separated concerns)
- DnD optimizations from @dnd-kit
- No heavy computations or large data sets expected

## Code Quality

### TypeScript
- Strict mode enabled
- No `any` types - use proper typing
- Interfaces over type aliases for object shapes
- Enums or string literals for fixed values

### Linting
- ESLint configured with React and TypeScript rules
- React Hooks rules enforced
- Run `npm run lint` before committing

## Common Patterns to Follow

### Adding a New Task Property
1. Update `Task` type in `src/types/index.ts`
2. Update `AddTaskModal.tsx` to include input field
3. Update `TaskCard.tsx` to display the property
4. Update localStorage schema version if needed

### Adding a New Column
1. Update `COLUMNS` constant in `BoardContext.tsx`
2. Update column IDs type in `src/types/index.ts`
3. Test drag-and-drop between all columns

### Styling Consistency
- Use consistent spacing: `gap-4`, `p-4`, `mb-4`
- Use consistent rounded corners: `rounded-lg`
- Use consistent shadows: `shadow-md`
- Follow existing color patterns for task cards

## Known Limitations

- No backend persistence (localStorage only)
- No multi-user support or real-time collaboration
- No task attachments or file uploads
- No recurring tasks
- No task priorities or effort estimation

## Future Enhancement Ideas

- Task priorities (high, medium, low)
- Task descriptions/notes
- Subtasks/checklist items
- Task categories or projects
- Export/import functionality
- Keyboard shortcuts
- Undo/redo functionality
- Task templates
- Statistics and analytics dashboard

## Getting Help

- Check the README.md for user-facing documentation
- Review existing components for patterns
- TypeScript errors should guide you to type issues
- Console should be error-free in development

---

**Note**: This is a modern, well-structured React TypeScript project. Maintain the existing patterns, keep code clean and typed, and ensure all changes work in both themes and are responsive.
