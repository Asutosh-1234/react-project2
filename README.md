# User Directory Application

A modern, responsive React application that fetches and displays a paginated list of random users from an external API. This project has been built focusing on clean code, reusability, and modern design practices without relying on heavy external styling libraries.

## 🚀 Features

- **Paginated User List:** Browse through hundreds of users with seamless Next/Previous page navigation.
- **Modern Dark Theme:** Features a sleek dark mode design with gradient backgrounds and beautiful glassmorphism (frosted glass) effects on cards.
- **Skeleton Loading:** Displays shimmering skeleton placeholder cards while data is being fetched to improve perceived performance and user experience.
- **Responsive Layout:** CSS Grid is used to ensure the application looks great on all screen sizes, from mobile devices to large desktop monitors.
- **Robust Error Handling:** Graceful error catching and display states for failed API calls or empty responses.

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) for robust type safety and autocompletion.
- **Build Tool:** [Vite](https://vitejs.dev/) for extremely fast Hot Module Replacement (HMR) and optimized builds.
- **Styling:** Pure, modern CSS featuring CSS Variables, Grid/Flexbox layouts, and Backdrop Filters (no external libraries like Tailwind or Bootstrap).

## 📂 Project Structure

```text
src/
├── components/
│   ├── PaginationControls.tsx  # Handles Next/Prev page logic and button states
│   ├── SkeletonCard.tsx        # Shimmering loading placeholder
│   ├── UserCard.tsx            # Renders individual user details (avatar, name, email, etc.)
│   └── UserList.tsx            # Maps data array and handles grid layout
├── types/
│   └── user.ts                 # TypeScript interfaces for API responses and user objects
├── App.tsx                     # Main application container and state/fetch logic
├── main.tsx                    # Vite entry point
└── index.css                   # Global styles, variables, and dark theme definitions
```

## 💻 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You need to have Node.js installed on your machine.
- [Node.js](https://nodejs.org/en/) (v18 or higher recommended)

### Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd "assignment 2"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *Note: If you use Bun, you can also run `bun install`.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173`).

## 💡 Architecture & Design Decisions

- **Why Pure CSS?** To keep dependencies minimal and showcase fundamental frontend skills, styling was implemented using pure CSS modules. It uses a scalable CSS variable system to easily manage colors for the dark gradient theme.
- **Type Safety:** The API returns a deeply nested object for each user. Creating detailed interfaces in `src/types/user.ts` ensures that typos are caught at compile-time and IDE autocomplete works flawlessly.
- **Separation of Concerns:** Data fetching and state management are isolated in `App.tsx`, while presentation is deferred to `UserList`, `UserCard`, and `PaginationControls`. This makes components highly reusable and testable.
