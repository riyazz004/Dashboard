import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  BarChart2,
  Settings,
  Zap,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Users", href: "/users", icon: Users },
  { label: "Todos", href: "/todos", icon: CheckSquare },
  { label: "Analytics", href: "/analytics", icon: BarChart2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function AppSidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold text-lg text-zinc-900 dark:text-zinc-100">NexBoard</span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 p-3 flex-1">
        <p className="px-3 py-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          Main Menu
        </p>
        {navItems.map(({ label, href, icon: Icon }) => {
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold dark:bg-indigo-900/40 dark:text-indigo-300">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">Admin</p>
            <p className="text-xs text-zinc-500 truncate">admin@nexboard.app</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
