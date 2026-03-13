import { useState } from "react";
import { Plus, X, Calendar, AlertCircle } from "lucide-react";

type Task = {
  id: number;
  title: string;
  subject: string;
  dueDate: string;
  status: "urgent" | "upcoming" | "done";
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "DSA Assignment 3", subject: "Data Structures", dueDate: "Mar 15", status: "urgent" },
    { id: 2, title: "Database Project Report", subject: "Database Systems", dueDate: "Mar 18", status: "upcoming" },
    { id: 3, title: "React Portfolio Website", subject: "Web Development", dueDate: "Mar 20", status: "upcoming" },
    { id: 4, title: "OS Lab Assignment", subject: "Operating Systems", dueDate: "Mar 12", status: "done" },
    { id: 5, title: "Software Design Document", subject: "Software Engineering", dueDate: "Mar 16", status: "urgent" },
  ]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", subject: "", dueDate: "" });
  const [filter, setFilter] = useState<"all" | "urgent" | "upcoming" | "done">("all");

  const filteredTasks = filter === "all" ? tasks : tasks.filter((t) => t.status === filter);
  const completedCount = tasks.filter((t) => t.status === "done").length;
  const progress = (completedCount / tasks.length) * 100;

  const addTask = () => {
    if (newTask.title && newTask.subject && newTask.dueDate) {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          title: newTask.title,
          subject: newTask.subject,
          dueDate: newTask.dueDate,
          status: "upcoming",
        },
      ]);
      setNewTask({ title: "", subject: "", dueDate: "" });
      setShowAddTask(false);
    }
  };

  const toggleTaskStatus = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "done" ? "upcoming" : "done" }
          : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
        <h2 className="mb-3">My Tasks</h2>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{completedCount} of {tasks.length} completed</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2">
            <div
              className="bg-white h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {["all", "urgent", "upcoming", "done"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status as typeof filter)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filter === status
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`bg-card border rounded-xl p-4 shadow-sm ${
              task.status === "done" ? "opacity-60" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={task.status === "done"}
                onChange={() => toggleTaskStatus(task.id)}
                className="mt-1 w-5 h-5 rounded border-border accent-primary cursor-pointer"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className={`text-card-foreground mb-1 ${task.status === "done" ? "line-through" : ""}`}>
                      {task.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{task.subject}</p>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{task.dueDate}</span>
                  </div>
                  {task.status === "urgent" && (
                    <span className="flex items-center gap-1 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      Urgent
                    </span>
                  )}
                  {task.status === "upcoming" && (
                    <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">
                      Upcoming
                    </span>
                  )}
                  {task.status === "done" && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      Done
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-xl p-6 w-full max-w-md">
            <h3 className="text-card-foreground mb-4">Add New Task</h3>
            <div className="space-y-4">
              <div>
                <label className="text-card-foreground mb-2 block">Task Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter task title"
                />
              </div>
              <div>
                <label className="text-card-foreground mb-2 block">Subject</label>
                <input
                  type="text"
                  value={newTask.subject}
                  onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter subject"
                />
              </div>
              <div>
                <label className="text-card-foreground mb-2 block">Due Date</label>
                <input
                  type="text"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Mar 25"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={addTask}
                  className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Add Task
                </button>
                <button
                  onClick={() => setShowAddTask(false)}
                  className="flex-1 bg-secondary text-secondary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowAddTask(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
