# MERN Task Manager — Azure Deployment Checkpoint

A full-stack Task Manager application built with the MERN stack (MongoDB, Express, React, Node.js) and deployed on Microsoft Azure App Service.

---

## Live Demo

> **URL:** `https://<your-app-name>.azurewebsites.net`  
> *(Replace with your Azure Web App URL after deployment)*

---

## Features

- Create, read, update, and delete tasks
- Mark tasks as complete/incomplete
- Set task priority (Low, Medium, High)
- Add optional task descriptions
- Responsive UI that works on mobile and desktop
- RESTful API backend
- Cloud database with MongoDB Atlas
- Production deployment on Microsoft Azure

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, CSS |
| Backend | Node.js, Express 4 |
| Database | MongoDB Atlas (Mongoose) |
| Cloud Platform | Microsoft Azure App Service |
| Version Control | Git / GitHub |

---

## Project Structure

```
Checkpoint Deployment/
├── client/                     # React frontend
│   ├── public/
│   └── src/
│       ├── App.js              # Main UI component
│       ├── App.css             # Styles
│       └── api.js              # API helper functions
├── server/                     # Express backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/
│   │   └── Task.js             # Task schema
│   ├── routes/
│   │   └── tasks.js            # CRUD route handlers
│   ├── server.js               # Entry point
│   ├── .env                    # Environment variables (never commit)
│   └── .env.example            # Environment variable template
├── package.json                # Root scripts
├── web.config                  # Azure IIS → Node.js config
├── .deployment                 # Azure deployment hook
└── .gitignore
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Object

```json
{
  "_id": "64a1b2c3d4e5f6a7b8c9d0e1",
  "title": "Finish Azure deployment",
  "description": "Deploy the MERN app to Azure App Service",
  "completed": false,
  "priority": "high",
  "createdAt": "2026-06-15T10:00:00.000Z",
  "updatedAt": "2026-06-15T10:00:00.000Z"
}
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd "Checkpoint Deployment"
```

### 2. Configure Environment Variables

```bash
cp server/.env.example server/.env
```

Open `server/.env` and fill in your MongoDB Atlas connection string:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/taskmanager?retryWrites=true&w=majority
```

### 3. Install Dependencies

```bash
npm install --prefix server
npm install --prefix client
```

### 4. Run in Development

Open two terminals:

```bash
# Terminal 1 — backend (runs on port 5000)
cd server && npm run dev

# Terminal 2 — frontend (runs on port 3000)
cd client && npm start
```

Open `http://localhost:3000` in your browser. The React app proxies API calls to the Express server automatically.

---

## MongoDB Atlas Setup

1. Sign up at [mongodb.com/atlas](https://cloud.mongodb.com)
2. Create a free **M0 cluster**
3. Go to **Database Access** → Add a database user with a username and password
4. Go to **Network Access** → Add IP Address → `0.0.0.0/0` *(required for Azure)*
5. Go to **Clusters** → **Connect** → **Connect your application** → copy the connection string
6. Paste it into `server/.env` replacing `<username>`, `<password>`, and `<cluster>`

---

## Deploying to Azure

### Step 1 — Build the React App

```bash
cd client && npm run build
```

This creates `client/build/` which Express serves as static files in production.

### Step 2 — Create an Azure Web App

1. Log in to the [Azure Portal](https://portal.azure.com)
2. Click **Create a resource** → **Web** → **Web App**
3. Configure:
   - **Name:** `mern-task-manager-yourname` *(must be globally unique)*
   - **Runtime stack:** Node 18 LTS
   - **Operating System:** Linux
   - **Region:** Choose the closest to you
   - **Pricing tier:** Free F1
4. Click **Review + Create** → **Create**

### Step 3 — Set Environment Variables on Azure

In your Web App → **Configuration** → **Application settings** → click **+ New application setting** for each:

| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `PORT` | `8080` |

Click **Save** and **Continue**.

### Step 4 — Deploy via GitHub

1. Push this project to a GitHub repository
2. In your Azure Web App → **Deployment Center**
3. Set **Source** to **GitHub**
4. Authenticate and select your repository and branch
5. Click **Save** — Azure will deploy automatically on every push

**Alternative: Deploy via Local Git**

```bash
# Get your Git URL from Azure → Deployment Center → Local Git
git remote add azure https://<yourapp>.scm.azurewebsites.net/<yourapp>.git
git push azure main
```

### Step 5 — Verify Deployment

Visit your live app at:
```
https://<your-app-name>.azurewebsites.net
```

---

## Environment Variables Reference

| Variable | Description | Example |
|---|---|---|
| `NODE_ENV` | Application environment | `production` |
| `PORT` | Port the server listens on | `5000` (dev) / `8080` (Azure) |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |

> Never commit your `.env` file. It is listed in `.gitignore`.

---

## Scripts

From the root directory:

| Script | Description |
|---|---|
| `npm run install-all` | Install dependencies for both server and client |
| `npm start` | Start the production server |
| `npm run dev` | Start server and client concurrently (development) |
| `npm run build` | Build the React frontend for production |

---

## Author

**Law_Adagbon**  
GoMyCode — System Design: Cloud Fundamentals & Deployment Checkpoint
