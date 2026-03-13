import { useState } from "react";
import { AlertCircle, GraduationCap, BookOpen, Building2 } from "lucide-react";

type Notice = {
  id: number;
  title: string;
  content: string;
  category: "Exam" | "Class" | "University";
  important: boolean;
  date: string;
};

export default function Notices() {
  const [filter, setFilter] = useState<"all" | "Exam" | "Class" | "University">("all");

  const notices: Notice[] = [
    {
      id: 1,
      title: "Mid-term Exam Schedule Released",
      content: "The mid-term examination schedule has been released. Please check the academic portal for your exam dates.",
      category: "Exam",
      important: true,
      date: "Mar 13, 2026",
    },
    {
      id: 2,
      title: "Database Lab Cancelled - Mar 14",
      content: "The Database Lab scheduled for March 14th is cancelled due to faculty meeting. Makeup class will be announced soon.",
      category: "Class",
      important: false,
      date: "Mar 12, 2026",
    },
    {
      id: 3,
      title: "Library Hours Extended",
      content: "Library will remain open until 10 PM on weekdays during exam week to facilitate student preparation.",
      category: "University",
      important: false,
      date: "Mar 11, 2026",
    },
    {
      id: 4,
      title: "Final Project Submission Deadline",
      content: "All final year project submissions must be completed by March 25th. Late submissions will not be accepted.",
      category: "Exam",
      important: true,
      date: "Mar 10, 2026",
    },
    {
      id: 5,
      title: "Web Development Workshop",
      content: "A special workshop on Advanced React Patterns will be conducted on March 20th. Registration is open.",
      category: "Class",
      important: false,
      date: "Mar 9, 2026",
    },
    {
      id: 6,
      title: "Campus Wi-Fi Maintenance",
      content: "Wi-Fi services will be temporarily unavailable on March 15th from 2 AM to 6 AM for scheduled maintenance.",
      category: "University",
      important: true,
      date: "Mar 8, 2026",
    },
  ];

  const filteredNotices = filter === "all" ? notices : notices.filter((n) => n.category === filter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Exam":
        return <GraduationCap className="w-5 h-5" />;
      case "Class":
        return <BookOpen className="w-5 h-5" />;
      case "University":
        return <Building2 className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Exam":
        return "bg-purple-500";
      case "Class":
        return "bg-blue-500";
      case "University":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
        <h2 className="mb-1">Notice Board</h2>
        <p className="opacity-90">Stay updated with latest announcements</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {["all", "Exam", "Class", "University"].map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category as typeof filter)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filter === category
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className={`bg-card rounded-xl p-5 shadow-sm border-2 transition-shadow hover:shadow-md ${
              notice.important ? "border-destructive" : "border-border"
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className={`${getCategoryColor(notice.category)} text-white p-2 rounded-lg`}>
                {getCategoryIcon(notice.category)}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className={notice.important ? "text-destructive" : "text-card-foreground"}>
                    {notice.title}
                  </h4>
                  {notice.important && (
                    <span className="bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                      <AlertCircle className="w-3 h-3" />
                      Important
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm mb-2">{notice.content}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className={`${getCategoryColor(notice.category)} text-white px-2 py-1 rounded`}>
                    {notice.category}
                  </span>
                  <span>{notice.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
