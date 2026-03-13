import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Schedule from "./pages/Schedule";
import Tasks from "./pages/Tasks";
import Notices from "./pages/Notices";
import Profile from "./pages/Profile";
import Attendance from "./pages/Attendance";
import GPA from "./pages/GPA";
import Chat from "./pages/Chat";
import Layout from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "schedule", Component: Schedule },
      { path: "tasks", Component: Tasks },
      { path: "notices", Component: Notices },
      { path: "profile", Component: Profile },
      { path: "attendance", Component: Attendance },
      { path: "gpa", Component: GPA },
      { path: "chat", Component: Chat },
    ],
  },
]);
