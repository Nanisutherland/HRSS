# TaskFlow - Modern To-Do App

A beautiful, feature-rich Kanban-style task management application built with React, TypeScript, and Tailwind CSS.

## Features

### Core Features
- **Kanban Board Layout**: Three columns (To-Do, In Progress, Done) for organizing tasks
- **Drag & Drop**: Smooth drag-and-drop functionality to move tasks between columns and reorder within columns
- **Task Management**: Create, edit, and delete tasks with ease
- **Rich Task Details**:
  - Task name
  - Due date with date/time picker
  - Multiple labels/tags
  - Custom color coding for visual organization

### UI/UX Features
- **Modern Design**: Clean, professional interface with smooth animations
- **Dark/Light Theme**: Toggle between dark and light modes with persistent preference
- **Responsive Layout**: Works beautifully on desktop, tablet, and mobile devices
- **Search**: Quick search across all tasks
- **Advanced Filtering**: Filter tasks by:
  - Column status
  - Labels/tags
- **Visual Indicators**:
  - Overdue task highlighting
  - Task count per column
  - Color-coded task cards

### Technical Features
- **Local Storage**: All tasks and preferences are saved automatically
- **Real-time Updates**: Instant UI updates for all actions
- **TypeScript**: Full type safety throughout the application
- **Modern Stack**: Built with latest React, Vite, and Tailwind CSS v4

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Drag & Drop**: @dnd-kit (modern, accessible DnD library)
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd HRSS
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Usage Guide

### Creating Tasks

1. Click the **+** button in any column header
2. Fill in task details:
   - **Task Name** (required)
   - **Due Date** (optional)
   - **Labels** (optional) - Add multiple labels by typing and pressing Enter or clicking the + button
   - **Color** (optional) - Choose from 9 predefined colors
3. Click **Add Task**

### Managing Tasks

- **Move Tasks**: Drag and drop tasks between columns or within the same column to reorder
- **Edit Tasks**: Click the edit icon (pencil) on any task card
- **Delete Tasks**: Click the delete icon (trash) on any task card
- **Search**: Use the search bar in the header to find tasks by name
- **Filter**: Click the filter icon to show/hide the filter panel

### Theme Switching

Click the sun/moon icon in the header to toggle between light and dark themes. Your preference is saved automatically.

## Project Structure

```
src/
├── components/         # React components
│   ├── Board.tsx      # Main kanban board with DnD
│   ├── Column.tsx     # Individual column component
│   ├── TaskCard.tsx   # Task card with actions
│   ├── AddTaskModal.tsx # Modal for creating/editing tasks
│   ├── Header.tsx     # App header with search and theme toggle
│   └── FilterPanel.tsx # Advanced filtering panel
├── contexts/          # React contexts
│   ├── BoardContext.tsx # Task management state
│   └── ThemeContext.tsx # Theme state
├── types/             # TypeScript type definitions
│   └── index.ts
├── utils/             # Utility functions
│   ├── storage.ts     # LocalStorage helpers
│   └── helpers.ts     # General helpers
├── App.tsx            # Root component
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind config
```

## Key Components

### Board
The main component that orchestrates the drag-and-drop functionality and renders all columns.

### Column
Renders a single column with its tasks and handles the droppable area.

### TaskCard
Displays individual task information with hover actions for editing and deletion.

### AddTaskModal
Reusable modal for both creating new tasks and editing existing ones.

## Storage

All data is stored in the browser's localStorage:
- Tasks and board state are automatically saved on every change
- Theme preference is persisted across sessions
- No backend or database required

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Design inspired by modern task management applications
- Icons by Lucide
- Drag and drop powered by dnd-kit
