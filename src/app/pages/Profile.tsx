import { useNavigate } from "react-router";
import { User, Mail, Phone, BookOpen, Users, Moon, Sun, LogOut, BarChart2, Calculator, MessageCircle, ChevronRight } from "lucide-react";
import { useTheme } from "../components/ThemeProvider";

export default function Profile() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-gradient-to-br from-primary to-accent text-white p-8 rounded-xl shadow-lg text-center">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-12 h-12 text-primary" />
        </div>
        <h2 className="mb-1">John Doe</h2>
        <p className="opacity-90">Student ID: CS2026001</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-card-foreground mb-4">Personal Information</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-card-foreground">john.doe@university.edu</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="text-card-foreground">+1 234 567 8900</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="text-card-foreground">Computer Science</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Section</p>
              <p className="text-card-foreground">CS-A (Semester 6)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-card-foreground mb-4">Academic Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-secondary rounded-lg p-4 text-center">
            <p className="text-2xl text-primary mb-1">3.8</p>
            <p className="text-sm text-muted-foreground">Current GPA</p>
          </div>
          <div className="bg-secondary rounded-lg p-4 text-center">
            <p className="text-2xl text-primary mb-1">92%</p>
            <p className="text-sm text-muted-foreground">Attendance</p>
          </div>
          <div className="bg-secondary rounded-lg p-4 text-center">
            <p className="text-2xl text-primary mb-1">6</p>
            <p className="text-sm text-muted-foreground">Courses</p>
          </div>
          <div className="bg-secondary rounded-lg p-4 text-center">
            <p className="text-2xl text-primary mb-1">24</p>
            <p className="text-sm text-muted-foreground">Credits</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-card-foreground mb-4">Quick Access</h3>
        <div className="space-y-2">
          <button
            onClick={() => navigate("/app/attendance")}
            className="w-full flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <BarChart2 className="w-5 h-5 text-primary" />
              <span className="text-card-foreground">Attendance Tracker</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => navigate("/app/gpa")}
            className="w-full flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <Calculator className="w-5 h-5 text-primary" />
              <span className="text-card-foreground">GPA Calculator</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => navigate("/app/chat")}
            className="w-full flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-primary" />
              <span className="text-card-foreground">Class Group Chat</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-card-foreground mb-4">Settings</h3>
        <div className="space-y-3">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between p-3 bg-secondary rounded-lg hover:opacity-90 transition-opacity"
          >
            <div className="flex items-center gap-3">
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
              <span className="text-card-foreground">
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </span>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors ${theme === "dark" ? "bg-primary" : "bg-muted"}`}>
              <div
                className={`w-5 h-5 bg-white rounded-full m-0.5 transition-transform ${
                  theme === "dark" ? "translate-x-6" : ""
                }`}
              ></div>
            </div>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90 transition-opacity"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
