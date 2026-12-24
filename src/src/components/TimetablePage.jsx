import { useState } from "react";
import { DAYS, TIMETABLE } from "../data/schoolData";

export default function TimetablePage() {
  const [day, setDay] = useState("Mon");
  const rows = TIMETABLE[day];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">📅 School Timetable</h1>
        <p className="text-sm text-rose-200/70">Your weekly academic schedule.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {DAYS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition cursor-pointer ${
              day === d
                ? "fn-btn"
                : "border border-rose-200/14 bg-[#2a0b12]/70 text-rose-200/80 hover:border-rose-300/35"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="fn-card overflow-x-auto p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rose-200/12 text-rose-200/65">
            <tr>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Teacher</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rose-200/10">
            {rows.map((row) => (
              <tr key={row.time} className="hover:bg-rose-500/8 transition">
                <td className="px-4 py-3 text-rose-200/80 tabular-nums">{row.time}</td>
                <td className="px-4 py-3 font-medium text-rose-50">{row.subject}</td>
                <td className="px-4 py-3 text-rose-200/65">{row.teacher}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-rose-200/50">
        Sample timetable. Replace with the school&apos;s actual schedule.
      </p>
    </div>
  );
}
