import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />
      <div className="flex-1">
        <TopBar title="Browse Nodes" subtitle="SUBBrowse Nodes" />
        <main className="p-6 lg:p-8">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="text-lg font-semibold">Coming next</div>
            <p className="mt-2 text-sm text-slate-600">This route is wired and ready for the live data layer. We can expand it into a full page once the design is locked.</p>
          </div>
        </main>
      </div>
    </div>
  );
}
