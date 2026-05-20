# Student Management System

A modern single-page web application for managing student records, built with **React 19**, **TypeScript**, and **Material UI (MUI v9)**.

**Author:** Mohamed Saleh

---

## Overview

This project is a full CRUD-style student management app. Users can browse a list of students, view individual profiles, add new students, edit existing records, and delete entries — all through a clean, responsive UI powered by React Router and global state via the Context API.

Student data is held in memory (initialized from static seed data) and updated in real time as you add, edit, or remove students.

---

## Features

### Home page
- Welcome hero section with a short project description
- Quick-action buttons: **View Students** and **Add Student**
- Feature cards highlighting the main capabilities of the app

### Student list (`/students`)
- Material UI table showing **ID**, **Name**, **Age**, and **Class**
- Per-row actions:
  - **View** — open student details
  - **Edit** — open the edit form
  - **Delete** — remove the student from the list
- **Add Student** button linking to the add form
- Alert when the student count reaches **5** (maximum limit notification)

### Add student (`/students/add`)
- Form with validation via **react-hook-form**
- Fields: Name, Email, Age, Class
- Required-field validation with inline error messages
- On success, redirects to the student list

### Edit student (`/students/edit/:id`)
- Pre-filled form loaded from the selected student
- Same fields and validation as Add Student
- Updates the record in global state and redirects to the list

### Student details (`/students/:id`)
- Read-only view of a single student: Name, Email, Age, Class
- Loaded dynamically from the URL parameter

### Global state (Context API)
- `StudentProvider` wraps the app and manages all student data
- Custom hook `useStudents()` exposes:
  - `students` — current list
  - `addStudent` — create with auto-generated ID
  - `editStudent` — update by ID
  - `deleteStudent` — remove by ID

### Layout & navigation
- **Navbar** — links to Home, Students, and Add Student
- **MainLayout** — shared shell with navbar, padded content area, and footer
- **Footer** — copyright notice with the current year

---

## Tech stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vite.dev/) | Build tool and dev server |
| [React Router v7](https://reactrouter.com/) | Client-side routing |
| [Material UI v9](https://mui.com/) | UI components and styling |
| [Emotion](https://emotion.sh/) | CSS-in-JS (MUI styling engine) |
| [react-hook-form](https://react-hook-form.com/) | Form state and validation |
| React Context API | Global student state |

---

## Project structure

```
src/
├── components/
│   ├── Navbar.tsx           # Top navigation bar
│   └── footer.tsx           # Page footer
├── context/
│   └── StudentContext.tsx   # Global state + useStudents hook
├── layouts/
│   └── MainLayout.tsx       # Navbar + content + footer
├── pages/
│   ├── Home.tsx             # Landing page
│   ├── StudentTable.tsx     # Student list table
│   ├── AddStudent.tsx       # Add student form
│   ├── EditStudent.tsx      # Edit student form
│   └── StudentDetails.tsx   # Single student view
├── routes/
│   └── AppRoutes.tsx        # Route definitions
├── types/
│   └── student.ts           # StudentType interface
├── utils/
│   └── data.ts              # Initial seed data
├── App.tsx                  # Root component
└── main.tsx                 # Entry point (Router + Provider)
```

---

## Routes

| Path | Page | Description |
|---|---|---|
| `/` | Home | Welcome page and feature overview |
| `/students` | StudentTable | List all students with actions |
| `/students/add` | AddStudent | Form to add a new student |
| `/students/:id` | StudentDetails | View one student by ID |
| `/students/edit/:id` | EditStudent | Edit an existing student by ID |

---

## Student data model

| Field | Type | Description |
|---|---|---|
| `id` | `number` | Unique identifier (auto-generated on add) |
| `name` | `string` | Student full name |
| `email` | `string` | Student email address |
| `age` | `number` | Student age |
| `class` | `string` | Class or program (e.g. MBA) |

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm or yarn

### Installation

```bash
git clone <repository-url>
cd student-list
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

---

## Author

**Mohamed Saleh**

Built as a React training project for managing student records with routing, forms, context state, and Material UI.

---

## License

This project is for educational purposes.
