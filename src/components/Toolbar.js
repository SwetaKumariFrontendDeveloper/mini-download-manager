import { useTheme } from "../ThemeContext";

export default function Toolbar({ query, setQuery }) {
  const { theme, toggle } = useTheme();

  return (
    <header className="flex flex-col gap-3 p-4 border-b border-slate-200 bg-white dark:bg-slate-900">
      <h1 className="text-xl font-semibold italic text-slate-900 dark:text-slate-100">
        Mini Download Manager — {theme === "dark" ? "Dark" : "Light"}
      </h1>

      <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
        {/* Search input */}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or state..."
          className="flex-1 px-4 py-2 rounded-md bg-white border border-slate-200 dark:border-slate-700 dark:bg-slate-900/60 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
        />

        {/* Theme toggle button */}
        <button
          onClick={toggle}
          className="px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 transition"
        >
          Theme
        </button>
      </div>
    </header>
  );
}
