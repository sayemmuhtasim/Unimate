import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Schedule() {
  const [currentWeek, setCurrentWeek] = useState(0);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const schedule = [
    { day: 0, name: "Data Structures", time: "9:00-10:30", teacher: "Dr. Smith", room: "CS-101", color: "bg-blue-500" },
    { day: 0, name: "Database Systems", time: "11:00-12:30", teacher: "Prof. Johnson", room: "CS-205", color: "bg-green-500" },
    { day: 1, name: "Web Development", time: "9:00-10:30", teacher: "Dr. Williams", room: "IT-103", color: "bg-purple-500" },
    { day: 1, name: "Software Engineering", time: "2:00-3:30", teacher: "Dr. Brown", room: "CS-301", color: "bg-orange-500" },
    { day: 2, name: "Data Structures", time: "11:00-12:30", teacher: "Dr. Smith", room: "CS-101", color: "bg-blue-500" },
    { day: 2, name: "Operating Systems", time: "2:00-3:30", teacher: "Prof. Davis", room: "CS-202", color: "bg-red-500" },
    { day: 3, name: "Database Systems", time: "9:00-10:30", teacher: "Prof. Johnson", room: "CS-205", color: "bg-green-500" },
    { day: 3, name: "Web Development", time: "2:00-3:30", teacher: "Dr. Williams", room: "IT-103", color: "bg-purple-500" },
    { day: 4, name: "Operating Systems", time: "9:00-10:30", teacher: "Prof. Davis", room: "CS-202", color: "bg-red-500" },
    { day: 4, name: "Software Engineering", time: "11:00-12:30", teacher: "Dr. Brown", room: "CS-301", color: "bg-orange-500" },
  ];

  const getClassesForDay = (dayIndex: number) => {
    return schedule.filter((cls) => cls.day === dayIndex);
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentWeek(currentWeek - 1)}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <h2>Class Schedule</h2>
            <p className="opacity-90 text-sm mt-1">Week of Mar 13 - Mar 17</p>
          </div>
          <button
            onClick={() => setCurrentWeek(currentWeek + 1)}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {days.map((day, index) => (
          <div key={day}>
            <h3 className="text-foreground mb-3 px-2">{day}</h3>
            <div className="space-y-2">
              {getClassesForDay(index).length > 0 ? (
                getClassesForDay(index).map((cls, idx) => (
                  <div
                    key={idx}
                    className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-1 h-full ${cls.color} rounded-full`}></div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-card-foreground">{cls.name}</h4>
                          <span className="text-sm text-muted-foreground">{cls.time}</span>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>{cls.teacher}</p>
                          <p>Room: {cls.room}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-muted/30 border border-border rounded-xl p-4 text-center">
                  <p className="text-muted-foreground text-sm">No classes scheduled</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
