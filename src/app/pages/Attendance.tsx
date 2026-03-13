import { CheckCircle2, XCircle, Circle } from "lucide-react";

export default function Attendance() {
  const subjects = [
    { name: "Data Structures", attended: 42, total: 45, percentage: 93, color: "bg-blue-500" },
    { name: "Database Systems", attended: 38, total: 42, percentage: 90, color: "bg-green-500" },
    { name: "Web Development", attended: 40, total: 43, percentage: 93, color: "bg-purple-500" },
    { name: "Operating Systems", attended: 35, total: 40, percentage: 88, color: "bg-red-500" },
    { name: "Software Engineering", attended: 41, total: 44, percentage: 93, color: "bg-orange-500" },
  ];

  const recentAttendance = [
    { date: "Mar 13", subject: "Data Structures", status: "present" },
    { date: "Mar 13", subject: "Database Systems", status: "present" },
    { date: "Mar 12", subject: "Web Development", status: "present" },
    { date: "Mar 12", subject: "Operating Systems", status: "absent" },
    { date: "Mar 11", subject: "Software Engineering", status: "present" },
    { date: "Mar 11", subject: "Data Structures", status: "present" },
  ];

  const totalAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const totalClasses = subjects.reduce((sum, s) => sum + s.total, 0);
  const overallPercentage = Math.round((totalAttended / totalClasses) * 100);

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-gradient-to-br from-primary to-accent text-white p-6 rounded-xl shadow-lg">
        <h2 className="mb-3">Attendance Tracker</h2>
        <div className="text-center">
          <div className="text-5xl mb-2">{overallPercentage}%</div>
          <p className="opacity-90">Overall Attendance</p>
          <p className="text-sm opacity-80 mt-1">
            {totalAttended} / {totalClasses} classes attended
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-foreground mb-3">Subject-wise Attendance</h3>
        <div className="space-y-3">
          {subjects.map((subject) => (
            <div key={subject.name} className="bg-card border border-border rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-1 h-12 ${subject.color} rounded-full`}></div>
                <div className="flex-1">
                  <h4 className="text-card-foreground">{subject.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {subject.attended} / {subject.total} classes
                  </p>
                </div>
                <div className="text-right">
                  <div
                    className={`text-2xl ${
                      subject.percentage >= 90
                        ? "text-green-500"
                        : subject.percentage >= 75
                        ? "text-orange-500"
                        : "text-destructive"
                    }`}
                  >
                    {subject.percentage}%
                  </div>
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`${subject.color} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${subject.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-foreground mb-3">Recent Attendance</h3>
        <div className="space-y-2">
          {recentAttendance.map((record, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center gap-3"
            >
              {record.status === "present" ? (
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
              )}
              <div className="flex-1">
                <h4 className="text-card-foreground">{record.subject}</h4>
                <p className="text-sm text-muted-foreground">{record.date}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  record.status === "present"
                    ? "bg-green-500 text-white"
                    : "bg-destructive text-destructive-foreground"
                }`}
              >
                {record.status === "present" ? "Present" : "Absent"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-card-foreground mb-3">Attendance Guidelines</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-green-500" />
            <span>90% and above - Excellent</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-orange-500" />
            <span>75% - 89% - Good (Minimum required)</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-destructive" />
            <span>Below 75% - Detention/Ineligible for exams</span>
          </div>
        </div>
      </div>
    </div>
  );
}
