# Taskly — Task Management Dashboard

A responsive task-management dashboard built for the **Day 21 HTML, CSS & JavaScript challenge**.

## Preview

![Taskly Dashboard](screenshot.png)

> **Screenshot note:** The README expects a file named `screenshot.png` in the project root. Add your actual browser screenshot with that filename so GitHub/README renders it automatically.

## Project Overview

- **Project:** Taskly
- **Challenge:** Day 21
- **Type:** Task Management Dashboard
- **Technologies:** HTML5, CSS3, Vanilla JavaScript
- **Persistence:** Browser `localStorage`
- **Responsive:** Desktop, tablet and mobile

Taskly lets users manage tasks from a dashboard, including creating, editing, completing, deleting, searching and filtering tasks.

## Features

- Dashboard overview
- Sidebar workspace navigation
- My Tasks view
- Completed tasks view
- Project/category filtering
- Search tasks by title
- Filter by All / Active / Done
- Filter by High / Medium / Low priority
- Add tasks
- Edit tasks
- Delete tasks with confirmation
- Mark tasks complete/incomplete
- Dynamic task statistics
- Due-today count
- Completion-rate calculation
- Current-date display
- Browser `localStorage` persistence
- Notification interaction
- `/` keyboard shortcut for search
- `Escape` key closes modals
- Click-outside modal closing
- Responsive layout

## Main Dashboard Statistics

The dashboard calculates:

| Statistic | Description |
|---|---|
| All tasks | Total number of stored tasks |
| In progress | Tasks that are not completed |
| Completed | Completed tasks and total task count |
| Due today | Incomplete tasks due on the current date |
| Completion rate | Percentage of completed tasks |

## Default Tasks

The supplied JavaScript contains six initial tasks:

| Task | Priority | Category | Date | Status |
|---|---|---|---|---|
| Finish homepage responsive layout | High | Website development | 2025-03-25 | Active |
| Client feedback call | Medium | Meetings | 2025-03-25 | Active |
| Create presentation slides | High | Website redesign | 2025-03-27 | Active |
| Set up project analytics | High | Website development | 2025-03-28 | Active |
| Review onboarding screens | Medium | Mobile app | 2025-03-26 | Active |
| Update portfolio | High | Personal | 2025-03-30 | Completed |

After the first load, changes are stored under the browser local-storage key:

```text
tasklyTasks
```

## Project Structure

```text
day-21-taskly/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── screenshot.png
│
└── assets/
    ├── profile.jpg
    │
    └── icons/
        ├── dashboard.svg
        ├── tasks.svg
        ├── completed.svg
        ├── redesign.svg
        ├── development.svg
        ├── mobile.svg
        ├── settings.svg
        ├── help.svg
        ├── search.svg
        ├── notification.svg
        ├── edit.svg
        └── delete.svg
```

## HTML

The supplied `index.html` contains:

- Taskly branding
- Sidebar navigation
- Workspace navigation
- Project navigation
- Profile section
- Search bar
- Notification button
- Welcome section
- Statistics cards
- Task filters
- Priority selector
- Dynamic task-list container
- Add/edit task modal
- Delete confirmation modal

Tasks are rendered by JavaScript into:

```html
<div class="task-grid" id="taskList"></div>
```

## CSS

The supplied `style.css` provides:

- Global reset
- CSS custom properties
- Sidebar styling
- Navigation hover/active states
- Search UI
- Dashboard layout
- Statistics cards
- Task cards
- Priority badges
- Modal styling
- Hover effects
- Responsive breakpoints
- Mobile layout

### Main design colors

```css
--sidebar: #202622;
--sidebar-hover: #2c332f;
--sidebar-active: #343c37;
--background: #efebe5;
--white: #ffffff;
--text: #151716;
--muted: #858780;
--accent: #df6342;
--accent-hover: #ca5233;
--green: #18966b;
--orange: #e28735;
--red: #e15d55;
--border: #dedbd4;
```

### Responsive breakpoints

The supplied stylesheet includes:

- `1100px` — tablet adjustments
- `850px` — compact sidebar and one-column task list
- `600px` — mobile layout
- `380px` — very small screens

## JavaScript

The supplied `script.js` handles the application logic.

### State

```js
let currentFilter = "all";
let currentCategory = null;
let editingTaskId = null;
let deletingTaskId = null;
```

### Main functionality

The JavaScript implements:

- Task loading
- Task saving
- Date formatting
- Current-date display
- Task rendering
- Statistics calculation
- Complete/incomplete toggle
- Add-task modal
- Edit-task modal
- Delete confirmation modal
- Search
- Status filtering
- Priority filtering
- Project/category filtering
- Sidebar navigation
- Keyboard shortcuts
- Notification alert

## Local Storage

Taskly persists tasks with:

```js
localStorage.setItem("tasklyTasks", JSON.stringify(tasks));
```

Tasks are loaded with:

```js
JSON.parse(localStorage.getItem("tasklyTasks")) || defaultTasks;
```

### Reset the demo data

Open the browser developer console and run:

```js
localStorage.removeItem("tasklyTasks");
location.reload();
```

## How to Run

No npm, framework or build process is required.

### Method 1 — Browser

1. Keep `index.html`, `style.css`, `script.js` together.
2. Keep the complete `assets` folder beside them.
3. Open `index.html` in a browser.

### Method 2 — VS Code Live Server

1. Open the project folder in VS Code.
2. Install Live Server if needed.
3. Right-click `index.html`.
4. Choose **Open with Live Server**.

## User Interactions

### Add a task

1. Click **Add task**.
2. Enter the task name.
3. Select priority.
4. Select category.
5. Select due date.
6. Click **Save task**.

### Edit

Click the edit icon on a task card, change the values, then save.

### Complete

Click the circular checkbox on a task.

### Delete

Click the delete icon and confirm deletion.

### Search

Type into the **Search tasks...** field.

### Status filter

Use:

- All
- Active
- Done

### Priority filter

Use:

- All priorities
- High priority
- Medium priority
- Low priority

### Project filter

The sidebar provides:

- Website redesign
- Website development
- Mobile app

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `/` | Focus search |
| `Escape` | Close modals |

## UX / Accessibility Details

The supplied implementation includes:

- Semantic buttons for controls
- `aria-label` values for icon-only buttons
- Dialog role on the task modal
- `aria-modal="true"`
- `aria-labelledby`
- Keyboard Escape support
- Focus on the task-name field when opening the form
- Click-outside modal handling
- HTML escaping for task titles before rendering

## What I Practiced

This Day 21 project demonstrates practice with:

- HTML5 structure
- CSS Flexbox
- CSS Grid
- CSS variables
- Responsive design
- Component-style UI
- Vanilla JavaScript
- DOM manipulation
- Event listeners
- Event delegation
- Forms
- Modal interfaces
- Search
- Filtering
- Array methods
- Dynamic rendering
- Browser local storage
- Basic accessibility
- UI state management

## Challenge Progression

The main learning goal of this project is moving from a static interface toward a functional frontend application:

```text
UI
 ↓
User Interaction
 ↓
JavaScript Logic
 ↓
Application State
 ↓
Local Storage
```

## Future Improvements

Possible next steps:

- Drag-and-drop task ordering
- Task descriptions
- Subtasks
- Labels/tags
- Recurring tasks
- Real notification panel
- Settings page
- Dark mode
- Overdue indicators
- Sorting by date
- Sorting by priority
- Calendar view
- Export/import
- Backend database
- Authentication
- Cloud synchronization

## Credits

**Designed & developed by:** Vignesh

**Challenge:** Day 21 — HTML / CSS / JavaScript

**Project:** Taskly — Task Management Dashboard

## License

This is a personal learning and portfolio project. You may use it for learning and reference. Replace personal profile information and assets before using it as your own project.

---

**Built with HTML, CSS & JavaScript.**
