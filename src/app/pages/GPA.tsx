import { useState } from "react";
import { TrendingUp, Award } from "lucide-react";

export default function GPA() {
  const [customGrades, setCustomGrades] = useState([
    { subject: "Data Structures", credits: 4, grade: "", gradePoint: 0 },
    { subject: "Database Systems", credits: 3, grade: "", gradePoint: 0 },
    { subject: "Web Development", credits: 3, grade: "", gradePoint: 0 },
    { subject: "Operating Systems", credits: 4, grade: "", gradePoint: 0 },
    { subject: "Software Engineering", credits: 3, grade: "", gradePoint: 0 },
  ]);

  const previousSemesters = [
    { semester: "Semester 1", gpa: 3.6, credits: 18 },
    { semester: "Semester 2", gpa: 3.7, credits: 20 },
    { semester: "Semester 3", gpa: 3.9, credits: 19 },
    { semester: "Semester 4", gpa: 3.8, credits: 21 },
    { semester: "Semester 5", gpa: 3.9, credits: 20 },
  ];

  const gradeMapping: { [key: string]: number } = {
    "A+": 4.0,
    A: 4.0,
    "A-": 3.7,
    "B+": 3.3,
    B: 3.0,
    "B-": 2.7,
    "C+": 2.3,
    C: 2.0,
    "C-": 1.7,
    D: 1.0,
    F: 0.0,
  };

  const handleGradeChange = (index: number, grade: string) => {
    const newGrades = [...customGrades];
    newGrades[index].grade = grade;
    newGrades[index].gradePoint = gradeMapping[grade] || 0;
    setCustomGrades(newGrades);
  };

  const calculateGPA = () => {
    const totalPoints = customGrades.reduce(
      (sum, course) => sum + course.gradePoint * course.credits,
      0
    );
    const totalCredits = customGrades.reduce((sum, course) => sum + course.credits, 0);
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  };

  const calculateCGPA = () => {
    const totalPoints = previousSemesters.reduce(
      (sum, sem) => sum + sem.gpa * sem.credits,
      0
    );
    const totalCredits = previousSemesters.reduce((sum, sem) => sum + sem.credits, 0);
    return (totalPoints / totalCredits).toFixed(2);
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-gradient-to-br from-primary to-accent text-white p-6 rounded-xl shadow-lg text-center">
        <Award className="w-16 h-16 mx-auto mb-3" />
        <h2 className="mb-2">GPA Calculator</h2>
        <p className="opacity-90">Track your academic performance</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 text-center shadow-sm">
          <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-3xl text-primary mb-1">{calculateCGPA()}</p>
          <p className="text-sm text-muted-foreground">Cumulative GPA</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 text-center shadow-sm">
          <Award className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-3xl text-accent mb-1">{calculateGPA()}</p>
          <p className="text-sm text-muted-foreground">Predicted GPA</p>
        </div>
      </div>

      <div>
        <h3 className="text-foreground mb-3">Calculate Your GPA</h3>
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
          {customGrades.map((course, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-card-foreground">{course.subject}</span>
                <span className="text-sm text-muted-foreground">{course.credits} credits</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {Object.keys(gradeMapping).map((grade) => (
                  <button
                    key={grade}
                    onClick={() => handleGradeChange(index, grade)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      course.grade === grade
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                    }`}
                  >
                    {grade}
                  </button>
                ))}
              </div>
              {course.grade && (
                <p className="text-sm text-muted-foreground">
                  Grade Point: {course.gradePoint.toFixed(1)}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-foreground mb-3">Semester History</h3>
        <div className="space-y-3">
          {previousSemesters.map((sem, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-xl p-4 shadow-sm flex items-center justify-between"
            >
              <div>
                <h4 className="text-card-foreground">{sem.semester}</h4>
                <p className="text-sm text-muted-foreground">{sem.credits} credits</p>
              </div>
              <div className="text-right">
                <p className="text-2xl text-primary">{sem.gpa.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">GPA</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-card-foreground mb-3">Grade Scale</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {Object.entries(gradeMapping).map(([grade, point]) => (
            <div key={grade} className="flex justify-between bg-secondary rounded p-2">
              <span className="text-secondary-foreground">{grade}</span>
              <span className="text-muted-foreground">{point.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
