import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { KpiCard } from "@/components/KpiCard";
import { CalendarMonth } from "@/components/CalendarMonth";
import data from "@/data/events.json";

const totalEvents = data.events.length;

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />
      <div className="flex-1">
        <TopBar title="Event Intelligence Platform" subtitle="Track, manage and analyze major events and browse nodes." />
        <main className="p-6 lg:p-8">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <KpiCard label="Total Events" value="64" note={`${totalEvents} sample rows loaded from the sheet`} />
            <KpiCard label="Upcoming Events (30D)" value="18" note="Live + planned activations" />
            <KpiCard label="Browse Nodes" value="32" note="Created / in progress" />
            <KpiCard label="Markets Covered" value="7" note="US, UK, AU, CA, DE, FR, ES" />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <CalendarMonth />
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold">Upcoming Events</div>
              <div className="mt-4 space-y-4">
                {data.events.slice(0,4).map((ev:any) => (
                  <div key={ev.id} className="flex items-center justify-between rounded-xl border p-3">
                    <div>
                      <div className="font-medium">{ev.name}</div>
                      <div className="text-sm text-slate-500">{ev.type} • {ev.market}</div>
                    </div>
                    <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">{ev.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
