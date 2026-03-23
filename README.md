# Project Title
ui-component-compilation

## Table of Contents

## Technologies

- **Frontend**: React
  - Node.js version: <= 20.18

  ## Installation
  
### Frontend Setup

    Clone the repository:
    npm install
    npm run dev

## Docker Setup

### Build and Run with Docker Compose

To build and run both the frontend and backend services using Docker Compose, follow these steps:

1. **Ensure Docker and Docker Compose are installed** on your machine.

2. **From the project root directory**, run the following command to build the images and start the containers:

      ```bash
      docker build -t frontend:latest .
      docker run -idt -p 3000:3000 frontend:latest


### Folder structure
/project-root
    |   |-- node_modules/
    |   |-- src/
    |   |-- public/
    |   |-- package.json

---

## Architecture Overview (for Senior Architects)

### Purpose

This repository is a **UI component library / showcase application** — a self-contained React SPA that demonstrates a curated set of reusable, custom-built UI components. It is **not** a production application with business logic or backend integration; it serves as a reference catalogue and starting point for teams building front-end interfaces with a consistent design language (purple/violet brand palette defined via Tailwind).

There is no external API consumption, no authentication, and no state management library — all data is hardcoded or local component state.

---

### Tech Stack

| Layer            | Technology                                         | Notes                                                                                                            |
| ---------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Framework        | **React 18** (JSX, functional components, hooks)   | No class components; no TypeScript                                                                               |
| Build tool       | **Vite 6**                                         | Dev server on port 3000; path aliases `@` → `src/`, `@assets` → `src/assets/` ([vite.config.js](vite.config.js)) |
| Styling          | **Tailwind CSS 3** + PostCSS                       | Custom brand tokens in [`tailwind.config.js`](tailwind.config.js) (primary, secondary, accent, etc.)             |
| Routing          | **React Router v7** (BrowserRouter, nested Routes) | All routes defined in [`src/App.jsx`](src/App.jsx)                                                               |
| Table rendering  | **TanStack React Table v8**                        | Used in the [`Table`](src/components/Table.jsx) component                                                        |
| Icons            | **Iconify** (`@iconify/react`) + **Lucide React**  | Iconify for sidebar nav icons; Lucide for in-page icons                                                          |
| Select dropdowns | **react-select**                                   | Used in the [Drag & Drop](src/pages/DragAndDrop.jsx) page                                                        |
| Containerisation | **Docker** (Node 20 Alpine)                        | See [`Dockerfile`](Dockerfile) — builds then serves via `npm run dev`                                            |

---

### Application Structure

#### Entry Point & Shell

- [`src/main.jsx`](src/main.jsx) — Mounts the React app inside a `<BrowserRouter>`.
- [`src/App.jsx`](src/App.jsx) — Defines all routes within a shared `<Layout>` wrapper.
- [`src/Layout.jsx`](src/Layout.jsx) — Renders the persistent **Sidebar** navigation on the left and a content area (`<Outlet>`) with a **Breadcrumb** header. The sidebar is fixed-width (256 px).

#### Routing Map

All routes are flat (no deep nesting) and map 1-to-1 to demo pages:

| Route        | Page Component                             | What it demonstrates                                                           |
| ------------ | ------------------------------------------ | ------------------------------------------------------------------------------ |
| `/`          | [`Stats`](src/pages/Stats.jsx)             | A static stats/hero banner section                                             |
| `/forms`     | [`Forms`](src/pages/Forms.jsx)             | Text inputs, checkboxes, radio buttons, switches, and a multi-step form wizard |
| `/cards`     | [`Cards`](src/pages/Cards.jsx)             | Card layouts, selection cards with badges, and a nested object list            |
| `/chat`      | [`Chat`](src/pages/Chat.jsx)               | A styled chat message thread with selection tabs                               |
| `/tree-view` | [`TreeView`](src/pages/TreeView.jsx)       | Recursive tree view with expand/collapse and selection                         |
| `/table`     | [`Table`](src/pages/Table.jsx)             | Data table powered by TanStack React Table                                     |
| `/chat-bot`  | [`ChatBotDemo`](src/pages/ChatBotDemo.jsx) | A toggleable floating chatbot widget                                           |
| `/drag-drop` | [`DragAndDrop`](src/pages/DragAndDrop.jsx) | Drag-and-drop grid using the native HTML5 Drag API + react-select dropdowns    |
| `/others`    | [`TabsDemo`](src/pages/TabsDemo.jsx)       | Tabs, modal dialog, chips, and accordion                                       |

#### Reusable Components (`src/components/`)

These are the library's core deliverables — each is a standalone, props-driven component with no external state dependencies:

| Component         | File                                                    | Key behaviour                                                                                                                                                  |
| ----------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sidebar**       | [`Sidebar.jsx`](src/components/Sidebar.jsx)             | Fixed left nav; reads route config from [`constants/data.js`](src/constants/data.js); uses React Router `NavLink` with active-state styling                    |
| **Breadcrumb**    | [`Breadcrumb.jsx`](src/components/Breadcrumb.jsx)       | Auto-generates breadcrumb from current route path and nav data                                                                                                 |
| **Card**          | [`Card.jsx`](src/components/Card.jsx)                   | Generic wrapper card with optional title, customisable header/body classes                                                                                     |
| **SelectionCard** | [`SelectionCard.jsx`](src/components/SelectionCard.jsx) | Card variant with a selectable (check-circle) state for pick-one / pick-many UIs                                                                               |
| **TextInput**     | [`TextInput.jsx`](src/components/TextInput.jsx)         | Labeled text input with Tailwind utility styling                                                                                                               |
| **Checkbox**      | [`Checkbox.jsx`](src/components/Checkbox.jsx)           | Custom SVG checkbox with checked, unchecked, and indeterminate states                                                                                          |
| **RadioBtn**      | [`RadioBtn.jsx`](src/components/RadioBtn.jsx)           | Custom radio button with animated fill                                                                                                                         |
| **Switch**        | [`Switch.jsx`](src/components/Switch.jsx)               | Toggle switch with ripple effect, disabled state, and custom style overrides                                                                                   |
| **MultistepForm** | [`MultistepForm.jsx`](src/components/MultistepForm.jsx) | 4-step wizard (Account → Personal → Settings → Review) with progress indicator                                                                                 |
| **Table**         | [`Table.jsx`](src/components/Table.jsx)                 | TanStack React Table wrapper with column definitions via `createColumnHelper`                                                                                  |
| **TabBar**        | [`TabBar.jsx`](src/components/TabBar.jsx)               | Horizontal scrollable tab bar with animated underline slider and edge-fade indicators                                                                          |
| **Modal**         | [`Modal.jsx`](src/components/Modal.jsx)                 | Portal-based modal with ESC-dismiss, outside-click-dismiss, and configurable enter/exit animations (zoom, slide)                                               |
| **Accordion**     | [`Accordion.jsx`](src/components/Accordion.jsx)         | Collapsible panel with animated height transition                                                                                                              |
| **Chip**          | [`Chip.jsx`](src/components/Chip.jsx)                   | Pill-shaped label with optional close button                                                                                                                   |
| **SelectionTab**  | [`SelectionTab.jsx`](src/components/SelectionTab.jsx)   | Toggle-able pill button with star-recommended indicator                                                                                                        |
| **Chatbot**       | [`Chatbot.jsx`](src/components/Chatbot.jsx)             | Floating bot widget that expands into a chat panel; static messages from data file                                                                             |
| **BadgesList**    | [`BadgesList.jsx`](src/components/BadgesList.jsx)       | Grid of labelled badge groups with icons                                                                                                                       |
| **NestedList**    | [`NestedList.jsx`](src/components/NestedList.jsx)       | Recursively renders a deeply nested JS object as an indented list                                                                                              |
| **TreeView**      | [`TreeView/`](src/components/TreeView/)                 | Recursive tree with expand/collapse (`TreeView.jsx`) and individual node rendering (`TreeItem.jsx`); supports controlled & uncontrolled expanded/selected keys |

#### Data & Constants

[`src/constants/data.js`](src/constants/data.js) holds all static/mock data used across the app:
- **`navData`** — sidebar navigation items (title, path, icon key)
- **`chatMessages`** — sample chat conversation array
- **`selectionTabs`** — selection pill options with recommended flags
- **`badgesListData`** — badge group definitions with icons and styling
- **`dragAndDrop`** — technology stack options (Frontend, Backend, Cloud, etc.) with dropdown values for the drag-and-drop page

---

### Key Architectural Decisions

1. **Zero external state management** — All state is local (`useState`/`useEffect`). Suitable for a demo catalogue; would need Redux/Zustand/Context for production use.
2. **No component library dependency** — Every UI primitive (checkbox, radio, switch, modal, tabs) is built from scratch with Tailwind, making the code fully customisable without third-party component CSS conflicts.
3. **TanStack Table for data grids** — The one exception to "build from scratch"; used for its headless, type-safe column/row model.
4. **Portal-based Modal** — Uses `ReactDOM.createPortal` to render outside the component tree, avoiding z-index and overflow issues.
5. **Tailwind-first styling** — No CSS modules or styled-components; all styling through utility classes and a centralised theme in `tailwind.config.js`.
6. **Path aliases** — `@` and `@assets` Vite aliases keep imports clean (e.g., `import Card from "@/components/Card"`).
7. **Docker-ready** — The included Dockerfile builds and serves the app, suitable for quick deployment or CI preview environments.


