# Task Management Application with Local Database

This is a complete Task Management solution featuring a React frontend and a local Node.js/Express backend with SQLite for persistent data storage.

## 🚀 Quick Start

To run the application, you need to execute both the frontend and the backend servers. We have streamlined this into a single command.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Application
```bash
npm run start:all
```
This command concurrently starts:
- **Frontend**: `http://localhost:8080` (Vite)
- **Backend API**: `http://localhost:3001` (Express)

> **Note:** The application will automatically open in your default browser.

---

## 🏗️ Architecture

### Frontend
- **Framework**: React + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn UI
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router

### Backend (Local)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite (`server/database.sqlite`)
- **API Client**: Custom `api.ts` wrapper behaving like a headless CMS client.

## 📂 Data Storage

The application does **not** use a cloud database. All usage data is stored locally on your machine.
- **File**: `server/database.sqlite`
- **Backup**: You can back up this single file to save your entire application state.
- **Inspection**: You can use any SQLite viewer (like `DB Browser for SQLite` or the `sqlite3` CLI) to inspect the data.

## 🛠️ Individual Commands

If you prefer to run services separately (e.g., for debugging):

**Start Backend Only:**
```bash
node server/index.cjs
```

**Start Frontend Only:**
```bash
npm run dev
```

## 🐛 Troubleshooting

**"Port already in use"**
If port 3001 is busy, the backend will fail to start. Find and kill the process using that port, or check `server/index.cjs` to change the port (requires frontend updates).

**"Data not saving"**
Ensure the backend server is running. The frontend will log errors to the console if it cannot reach `http://localhost:3001`.
