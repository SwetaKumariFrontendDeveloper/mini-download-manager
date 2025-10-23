import { motion, AnimatePresence } from "framer-motion";

export default function TaskDrawer({ task, onClose }) {
  return (
    <AnimatePresence>
      {task && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40"
            onClick={onClose}
            role="presentation"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-96 bg-white dark:bg-slate-900 shadow-2xl z-50 p-6 overflow-auto"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold italic text-slate-900 dark:text-slate-100">
                  Details
                </h3>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-1 rounded-md bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 transition"
              >
                Close
              </button>
            </div>
            <div className="mt-6">
              <h3 className="text-lg font-semibold">{task.name}</h3>

              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded mt-2 overflow-hidden">
                <div className="flex-1 relative h-5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    role="progressbar"
                    className={`absolute top-0 left-0 h-full transition-all duration-300 ${
                      task.state === "Paused"
                        ? "bg-gray-300"
                        : task.state === "Error"
                        ? "bg-red-500"
                        : task.state === "Done"
                        ? "bg-green-500"
                        : "bg-blue-500"
                    }`}
                    style={{
                      width: `${task.progress}%`,
                      borderRadius: "9999px",
                    }}
                  ></div>

                  <span className="absolute inset-0 flex items-center justify-center text-[13px] font-medium text-gray-800 dark:text-white">
                    {task.progress.toFixed(2)}%
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="text-sm text-slate-500 font-medium mb-1">
                  Recent status changes
                </h4>
                <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {task.statusHistory?.map((entry, i) => (
                    <li key={i}>
                      <span className="text-slate-900 dark:text-slate-100 font-medium">
                        {entry.time}
                      </span>{" "}
                      <span className="text-slate-600 dark:text-slate-400">
                        {entry.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
