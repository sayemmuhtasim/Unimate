import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Calendar, CheckSquare, Bell, User } from "lucide-react";
import OfflineIndicator from "./OfflineIndicator";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/app", icon: Home, label: "Home" },
    { path: "/app/schedule", icon: Calendar, label: "Schedule" },
    { path: "/app/tasks", icon: CheckSquare, label: "Tasks" },
    { path: "/app/notices", icon: Bell, label: "Notices" },
    { path: "/app/profile", icon: User, label: "Profile" },
  ];

  const isActive = (path: string) => {
    if (path === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <OfflineIndicator />
      <header className="bg-primary text-primary-foreground p-4 shadow-lg">
        <h1 className="text-center">Student Dashboard</h1>
      </header>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      <nav className="bg-card border-t border-border shadow-lg sticky bottom-0 safe-area-inset-bottom">
        <div className="flex justify-around items-center px-2 py-2.5 max-w-screen-md mx-auto">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all min-w-[64px] ${
                isActive(item.path)
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground active:bg-secondary/50"
              }`}
            >
              <item.icon className={`${isActive(item.path) ? "w-6 h-6" : "w-5 h-5"} transition-all`} strokeWidth={isActive(item.path) ? 2.5 : 2} />
              <span className={`text-[10px] leading-tight text-center ${isActive(item.path) ? "font-medium" : ""}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
