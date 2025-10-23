import { useEffect, useMemo, useState } from "react";
import Toolbar from "./components/Toolbar";
import TaskList from "./components/TaskList";
import TaskDrawer from "./components/TaskDrawer";
import { initialTasks } from "./data";
import { ThemeProvider } from "./ThemeContext";

export default function App() {
  // Helper to get current time
  const now = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // 🧩 Initialize tasks with random progress & state
  const [tasks, setTasks] = useState(() =>
    initialTasks.map((t) => {
      const randomProgress = Math.floor(Math.random() * 100); // 0–99%
      const states = ["Queued", "Downloading", "Paused", "Error", "Done"];
      let randomState = states[Math.floor(Math.random() * states.length)];

      // Keep logic consistent
      if (randomProgress >= 100) randomState = "Done";

      return {
        ...t,
        progress: randomState === "Done" ? 100 : randomProgress,
        state: randomState,
        speed: randomState === "Downloading" ? (Math.random() * 3).toFixed(1) : 0,
        statusHistory: [
          { time: now(), status: randomState },
          ...(randomState === "Downloading"
            ? [{ time: now(), status: `Downloading ${randomProgress}%` }]
            : []),
        ],
      };
    })
  );

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  // 🔄 Simulate download progress
  useEffect(() => {
    const id = setInterval(() => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.state !== "Downloading") return t;

          const newProgress = Math.min(100, t.progress + Math.random() * 5);
          const history = [...t.statusHistory];

          if (newProgress >= 100) {
            history.push({ time: now(), status: "Completed" });
            return { ...t, state: "Done", progress: 100, speed: 0, statusHistory: history };
          }

          history.push({ time: now(), status: `Downloading ${Math.floor(newProgress)}%` });
          return {
            ...t,
            progress: newProgress,
            speed: (Math.random() * 3).toFixed(1),
            statusHistory: history,
          };
        })
      );
    }, 1000);

    return () => clearInterval(id);
  }, []);

  // ▶️ Pause / Resume / Retry / Start actions
  const handleAction = (task) => {
    setTasks((tasks) =>
      tasks.map((t) => {
        if (t.id !== task.id) return t;

        const history = [...t.statusHistory];
        const push = (s) => history.push({ time: now(), status: s });

        const transitions = {
          Downloading: () => ({ state: "Paused", note: "Paused" }),
          Paused: () => ({ state: "Downloading", note: "Resumed" }),
          Error: () => ({ state: "Downloading", note: "Retrying" }),
          Queued: () => ({ state: "Downloading", note: "Started" }),
        };

        const next = transitions[t.state]?.() || {};
        if (next.note) push(next.note);
        return { ...t, ...next, statusHistory: history };
      })
    );
  };

  // 🔍 Search filter
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;

    const map = { d: "downloading", p: "paused", e: "error", q: "queued" };
    const term = map[q] || q;

    return tasks.filter(
      (t) =>
        t.name?.toLowerCase().includes(term) ||
        t.state?.toLowerCase().includes(term)
    );
  }, [query, tasks]);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex justify-center py-10 bg-slate-50 dark:bg-slate-900">
        <div className="flex flex-col w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-lg border dark:border-slate-700 overflow-hidden">
          <Toolbar query={query} setQuery={setQuery} />
          <main className="p-6 md:p-8 flex-1">
            <TaskList tasks={filtered} onAction={handleAction} onOpen={setSelected} />
          </main>
          <TaskDrawer task={selected} onClose={() => setSelected(null)} />
        </div>
      </div>
    </ThemeProvider>
  );
}
