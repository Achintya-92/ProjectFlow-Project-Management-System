import express from "express";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import workspaceRoutes from "./routes/workspaceRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import calendarRoutes from "./routes/calendarRoutes.js";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://xxxxx.vercel.app",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => { 
  res.send(" APP Running...");
});

// Routes
app.use("/api/user", userRoutes);

// Authentication
app.use("/api/auth",authRoutes);

// Workspaces
app.use("/api/workspace", workspaceRoutes);

// Teams
app.use("/api/teams", teamRoutes);

// Projects
app.use("/api/projects", projectRoutes);

// Tasks
app.use("/api/tasks", taskRoutes);

// Activities
app.use("/api/activities", activityRoutes);

// Calendar
app.use("/api/calendar", calendarRoutes);

import dashboardRoutes from "./routes/DashboardRoutes.js";

app.use("/api/dashboard", dashboardRoutes);

export default app;

