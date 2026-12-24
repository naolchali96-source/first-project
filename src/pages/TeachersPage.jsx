import { TEACHERS } from "../data/schoolData";

export default function TeachersPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">👨‍🏫 Teacher Profiles</h1>
        <p className="text-sm text-slate-400">Meet your teachers and discover their subjects.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {TEACHERS.map((t) => (
          <div key={t.name} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-1">
            <h2 className="font-semibold">{t.name}</h2>
            <p className="text-sm text-amber-300">{t.subject}</p>
            <p className="text-xs text-slate-400">{t.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
