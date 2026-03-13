import { Calendar, BookOpen, CheckSquare, Bell, Clock } from "lucide-react";
import { useNavigate } from "react-router";

export default function Dashboard() {
  const navigate = useNavigate();

  const todayClasses = [
    { id: 1, name: "Data Structures", time: "9:00 AM - 10:30 AM", room: "CS-101", teacher: "Dr. Smith", color: "bg-blue-500" },
    { id: 2, name: "Database Systems", time: "11:00 AM - 12:30 PM", room: "CS-205", teacher: "Prof. Johnson", color: "bg-green-500" },
    { id: 3, name: "Web Development", time: "2:00 PM - 3:30 PM", room: "IT-103", teacher: "Dr. Williams", color: "bg-purple-500" },
  ];

  const pendingAssignments = [
    { id: 1, title: "DSA Assignment 3", subject: "Data Structures", dueDate: "Mar 15", urgent: true },
    { id: 2, title: "Database Project", subject: "Database Systems", dueDate: "Mar 18", urgent: false },
    { id: 3, title: "React Portfolio", subject: "Web Development", dueDate: "Mar 20", urgent: false },
  ];

  const recentNotices = [
    { id: 1, title: "Mid-term Exam Schedule Released", category: "Exam", important: true },
    { id: 2, title: "Library Hours Extended", category: "University", important: false },
  ];

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-gradient-to-r from-primary to-accent text-white p-6 rounded-xl shadow-lg">
        <h2 className="mb-1">Good Morning!</h2>
        <p className="opacity-90">You have {todayClasses.length} classes and {pendingAssignments.length} pending assignments today</p>
      </div>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-foreground">Today's Classes</h3>
        </div>
        <div className="space-y-3">
          {todayClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate("/app/schedule")}
            >
              <div className="flex items-start gap-3">
                <div className={`w-1 h-16 ${cls.color} rounded-full`}></div>
                <div className="flex-1">
                  <h4 className="text-card-foreground mb-1">{cls.name}</h4>
                  <div className="space-y-1 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      <span className="text-sm">{cls.teacher} • Room {cls.room}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <CheckSquare className="w-5 h-5 text-primary" />
          <h3 className="text-foreground">Pending Assignments</h3>
        </div>
        <div className="space-y-3">
          {pendingAssignments.map((assignment) => (
            <div
              key={assignment.id}
              className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate("/app/tasks")}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-card-foreground">{assignment.title}</h4>
                    {assignment.urgent && (
                      <span className="bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">
                        Urgent
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Due</p>
                  <p className="text-primary">{assignment.dueDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="text-foreground">Recent Notices</h3>
        </div>
        <div className="space-y-3">
          {recentNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-card border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
                notice.important ? "border-destructive" : "border-border"
              }`}
              onClick={() => navigate("/app/notices")}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className={notice.important ? "text-destructive" : "text-card-foreground"}>
                    {notice.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">{notice.category}</p>
                </div>
                {notice.important && (
                  <span className="bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">
                    Important
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
