import { useState } from "react";
import { DAYS, TIMETABLE } from "../data/schoolData";

export default function TimetablePage() {
  const [day, setDay] = useState("Mon");
  const rows = TIMETABLE[day];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">📅 School Timetable</h1>
        <p className="text-sm text-slate-400">Your weekly academic schedule.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {DAYS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition ${
              day === d
                ? "bg-amber-500 text-slate-950"
                : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Teacher</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {rows.map((row) => (
              <tr key={row.time}>
                <td className="px-4 py-3 text-slate-300">{row.time}</td>
                <td className="px-4 py-3 font-medium">{row.subject}</td>
                <td className="px-4 py-3 text-slate-400">{row.teacher}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500">
        Sample timetable. Replace with the school&apos;s actual schedule.
      </p>
    </div>
  );
}
