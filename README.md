# ⌨️ Build a Command Palette in React JS — Spotlight Search for Your Website (2026)

![Command Palette Preview](https://github.com/frontend-mastery12/Command-Palette/blob/3d77561c73420bd06f3244d900d0bff159c07844/Command%20Palette-B.png)

> A fully keyboard-driven Command Palette built from scratch in React — inspired by Raycast, Notion, and Linear. Press **Ctrl + K** to take control.

---

## 🧭 Overview

Build a **production-grade Command Palette** from scratch using **React JS** — with zero UI libraries and zero third-party component dependencies. This project teaches you how to architect a global keyboard-driven command layer that sits on top of any web application, enabling users to navigate, execute actions, and search content — all without touching the mouse.

The system is modular, scalable, and directly mirrors the UX patterns used by top-tier SaaS products like **Raycast**, **Notion**, **Linear**, and **Vercel**.

---

## ✨ Key Features

### ⌨️ Global Keyboard Trigger
- **Ctrl + K / Cmd + K** opens the palette from anywhere in the app
- Custom `useHotkeys` hook listens globally using `addEventListener`
- **Escape** key closes the palette cleanly and resets state
- Arrow keys navigate results; **Enter** executes the selected command

### 🔍 Real-Time Command Search
- Instant filtering as the user types — no delays, no debounce needed
- **Case-insensitive**, keyword-aware matching via a dedicated `filterCommands` utility
- Searches both command labels and associated keyword arrays
- Displays a friendly **"No results"** message with suggested categories when nothing matches

### 🗂️ Command Registry System
- Centralized `commands.js` file defines all available actions
- Each command includes an **ID**, **label**, **group**, **keywords**, **action type**, and optional **path**
- Supports three action types out of the box: `nav` (navigation), `theme` (UI toggle), and `copy` (clipboard)
- Fully extensible — add new commands in one place and they appear everywhere

### 🕓 Recent Commands (Persistent)
- Previously executed commands are saved to **localStorage**
- Recent commands surface automatically when the palette opens with no query
- Capped at the **5 most recent** entries to keep the list clean
- Each recent command is visually tagged with a **"Recent"** badge

### 🧩 Clean Modular Architecture
- Logic is split into focused, single-responsibility modules:
  - `commands.js` — command definitions
  - `search.js` — filtering logic
  - `action.js` — action handler
  - `utils.js` — localStorage helpers
  - `useCommandPalette.jsx` — open/close/query state
  - `useHotkeys.js` — keyboard shortcut binding
- No UI library required — built entirely with **React** and **Tailwind CSS**

### 🎨 Polished UI & UX
- Auto-focused input when the palette opens
- Active selection highlighted with keyboard-accessible states
- Group icons rendered dynamically based on command type
- Enter badge shown on the active item for clear visual feedback
- Keyboard legend at the bottom for discoverability

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **React JS** | Component architecture and state management |
| **Tailwind CSS** | Utility-first styling and layout |
| **React Router DOM** | Page navigation via command actions |
| **React Icons** | Group and UI icons |
| **localStorage API** | Persistent recent commands storage |
| **Vite** | Fast development server and build tool |

---

## 📁 Folder Structure

```
📦 Project Root
│
└── 🗂 src/
    ├── components/
    │   ├── CommandPalette.jsx     # Main palette UI — portal, results, keyboard events
    │   └── SearchPage.jsx         # Search trigger bar shown in the app header
    │
    ├── features/
    │   ├── commands.js            # Full command registry with labels, groups, keywords
    │   ├── action.js              # Action handler (navigate, theme toggle, clipboard)
    │   └── search.js              # filterCommands — real-time keyword search logic
    │
    ├── hooks/
    │   ├── useCommandPalette.jsx  # isOpen, query, toggle, close state management
    │   └── useHotkeys.js          # Global Ctrl+K / Cmd+K keyboard listener
    │
    ├── utils/
    │   └── utils.js               # saveRecentCommand, getRecentCommands (localStorage)
    │
    ├── App.jsx                    # Root component with routing and page layout
    └── main.jsx                   # React entry point
```

---

## ⚙️ How It Works

```
User Presses Ctrl + K
        ↓
useHotkeys fires → toggle() called
        ↓
Command Palette Modal Opens (via createPortal)
        ↓
Input Auto-Focused → User Types Query
        ↓
filterCommands() runs in real-time via useMemo
        ↓
Results render — Arrow Keys to navigate
        ↓
User presses Enter → handleAction() called
        ↓
  ┌─────────────────────────────────┐
  │  nav    → navigate(cmd.path)    │
  │  theme  → toggleTheme()         │
  │  copy   → clipboard + alert     │
  └─────────────────────────────────┘
        ↓
saveRecentCommand(cmd) → localStorage
        ↓
Palette closes → state resets
```

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/frontend-mastery12/Command-Palette.git
cd command-palette-react
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

> Open `http://localhost:5173` in your browser and press **Ctrl + K** to launch the palette.

---

## 📚 Commands Included

| Command | Group | Keywords | Action |
|---|---|---|---|
| Go to Dashboard | Navigation | home, main | Navigate to /dashboard |
| Go to Projects | Navigation | work, tasks | Navigate to /projects |
| React Course | Course | react, course | Navigate to /react-course-page |
| JavaScript Course | Course | javascript, course | Navigate to /javascript-course-page |
| TypeScript Course | Course | typescript, course | Navigate to /typescript-course-page |
| Toggle Dark Mode | Action | theme, appearance | Toggle UI theme |
| Copy Page URL | Action | link, share | Copy current URL to clipboard |

---

## 🎯 What You Will Learn

### ⚡ Architecture & Patterns
- How to build a global command registry in React
- How to use `createPortal` to render modals outside the component tree
- How to separate UI, logic, and data concerns into clean, scalable modules

### 🎨 UX Engineering
- Keyboard-first interaction design patterns
- How to build accessible, navigable lists with arrow key support
- How to give instant visual feedback without third-party animation libraries

### 🧠 React Fundamentals in Practice
- `useState`, `useEffect`, `useMemo`, `useCallback` — all used in real context
- Custom hooks as reusable logic containers
- `useMemo` for performance-optimized search filtering
- `useCallback` to stabilize event handler references

### 🌐 Real-World Skills
- Persisting user behavior with `localStorage`
- Routing actions from a command palette using React Router DOM
- Writing keyboard event listeners that clean up after themselves

---

## 📽️ Watch the Full Tutorial

🎥 **YouTube:** *(https://youtu.be/PJfoytgtCK0)*

---

## 👨‍💻 Author

**Frontend Mastery**
GitHub: [frontend-mastery12](https://github.com/frontend-mastery12)

---

> ⭐ If this project helped you, give it a star — it helps other developers find it!
