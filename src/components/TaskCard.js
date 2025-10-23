import { Pause, Play, RefreshCw, CheckSquare } from "lucide-react";

export default function TaskCard({ task, onAction, onOpen }) {
  const actionMap = {
    Downloading: { icon: Pause, label: "Pause" },
    Paused: { icon: Play, label: "Resume" },
    Error: { icon: RefreshCw, label: "Retry" },
    Done: { icon: CheckSquare, label: "Open" },
    Queued: { icon: Play, label: "Start" },
  };

  const badgeColorMap = {
    Downloading: "bg-blue-500 text-white",
    Error: "bg-red-500 text-white",
    Done: "bg-green-500 text-white",
    Queued: "bg-slate-200 text-slate-600",
    Paused: "bg-slate-200 text-slate-600",
  };

  const { label } = actionMap[task.state] || actionMap.Queued;
  const badgeClasses = badgeColorMap[task.state] || badgeColorMap.Queued;

  return (
    <div className="flex items-start justify-between p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
      <div className="flex-1 min-w-0">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {task?.name}
        </h2>

        {/* Dynamic Badge */}
        <div
          className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-md ${badgeClasses}`}
        >
          {task?.state}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 relative h-5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`absolute top-0 left-0 h-full transition-all duration-300 ${
                task.state === "Paused"
                  ? "bg-gray-300"
                  : task.state === "Error"
                  ? "bg-red-500"
                  : task.state === "Done"
                  ? "bg-green-500"
                  : "bg-blue-500"
              }`}
              style={{ width: `${task.progress}%`, borderRadius: "9999px" }}
            ></div>

            {/* Centered percentage text */}
            <span className="absolute inset-0 flex items-center justify-center text-[13px] font-medium text-gray-800 dark:text-white">
              {task.progress.toFixed(0)}%
            </span>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {task.speed} MB/s
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 ml-4">
        <button
          onClick={() => onOpen(task)}
          className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition leading-none"
        >
          Slide-in drawer →
        </button>

        <button
          onClick={() => onAction(task)}
          className="px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 transition"
        >
          {label}
        </button>
      </div>
    </div>
  );
}
