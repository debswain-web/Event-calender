import { Bell, Download, Search } from "lucide-react";

export function TopBar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="flex flex-col gap-4 border-b bg-white/80 backdrop-blur px-6 py-5 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-slate-50">
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button className="rounded-xl border p-2 hover:bg-slate-50"><Bell className="h-4 w-4" /></button>
          <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">DP</div>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_200px_200px_260px]">
        <div className="flex items-center gap-2 rounded-2xl border bg-white px-4 py-3 shadow-sm">
          <Search className="h-4 w-4 text-slate-400" />
          <input className="w-full outline-none text-sm" placeholder="Search events, browse nodes, owners..." />
        </div>
        <select className="rounded-2xl border bg-white px-4 py-3 text-sm shadow-sm"><option>All Markets</option></select>
        <select className="rounded-2xl border bg-white px-4 py-3 text-sm shadow-sm"><option>All Owners</option></select>
        <input className="rounded-2xl border bg-white px-4 py-3 text-sm shadow-sm" value="Jul 12 – Aug 12, 2026" readOnly />
      </div>
    </header>
  );
}
