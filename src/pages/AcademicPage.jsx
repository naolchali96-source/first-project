import { ACADEMIC_CARDS } from "../data/schoolData";

export default function AcademicPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">📚 Academic Corner</h1>
        <p className="text-sm text-slate-400">Your space for learning and academic growth.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        {ACADEMIC_CARDS.map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-1">
            <p className="text-xl">{card.icon}</p>
            <h2 className="font-semibold">{card.title}</h2>
            <p className="text-xs text-slate-400">{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
