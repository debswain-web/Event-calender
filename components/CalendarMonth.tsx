import { CalendarDays } from "lucide-react";

export function CalendarMonth() {
  const cells = [
    ["31","","1","2","3","4","5","6"],
    ["7","8","9","10","11","12","13","14"],
    ["15","16","17","18","19","20","21","22"],
    ["23","24","25","26","27","28","29","30"],
  ];
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">Event Calendar (Next 30 Days)</div>
          <div className="text-sm text-slate-500">A live grid connected to the sheet</div>
        </div>
        <button className="rounded-xl border px-3 py-2 text-sm font-medium hover:bg-slate-50">View Calendar</button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-xs font-semibold text-slate-500">
        {["SUN","MON","TUE","WED","THU","FRI","SAT"].map(d => <div key={d} className="px-2 py-1">{d}</div>)}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2">
        {cells.flatMap((week, wi) => week.map((day, di) => (
          <div key={`${wi}-${di}`} className="min-h-24 rounded-xl border p-2">
            <div className="text-sm text-slate-700">{day}</div>
          </div>
        )))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-600"><CalendarDays className="h-4 w-4 text-blue-600"/> Plan ahead with D-30 activation.</div>
    </div>
  );
}
