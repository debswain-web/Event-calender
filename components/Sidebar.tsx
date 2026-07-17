import Link from "next/link";
import { BarChart3, CalendarDays, Globe2, LayoutDashboard, ListTodo, Search, Settings, Workflow } from "lucide-react";

const nav = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/events", label: "Events", icon: ListTodo },
  { href: "/browse-nodes", label: "Browse Nodes", icon: Workflow },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "#", label: "Markets", icon: Globe2 },
  { href: "#", label: "Search", icon: Search },
  { href: "#", label: "Settings", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-slate-950 text-white min-h-screen sticky top-0">
      <div className="p-6 border-b border-white/10">
        <div className="text-2xl font-black tracking-tight text-blue-400">eBay</div>
        <div className="text-sm text-slate-300 mt-1">Event Intelligence Platform</div>
      </div>
      <nav className="p-4 space-y-1 flex-1">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={label} href={href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/10 hover:text-white transition">
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <div className="font-semibold text-white">Data Source</div>
          <div className="mt-2">Google Sheets</div>
          <div className="mt-1 text-xs opacity-80">Refresh the dashboard from the sheet.</div>
        </div>
      </div>
    </aside>
  );
}
