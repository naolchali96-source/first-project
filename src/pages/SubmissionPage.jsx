import { useState } from "react";

export default function SubmissionPage({
  type,
  heading,
  subtitle,
  titlePlaceholder,
  bodyPlaceholder,
  buttonLabel,
  categories,
  entries,
  onAdd,
}) {
  const [category, setCategory] = useState(categories?.[0] ?? "");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAdd({
      id: Date.now(),
      type,
      category: categories ? category : null,
      title: title.trim(),
      body: body.trim(),
    });
    setTitle("");
    setBody("");
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{heading}</h1>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
        {categories && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-amber-400"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={titlePlaceholder}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-amber-400"
        />

        <textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={bodyPlaceholder}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-amber-400"
        />

        <button className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition">
          {buttonLabel}
        </button>
      </form>

      {entries.length === 0 ? (
        <p className="text-sm text-slate-500">Nothing submitted here yet.</p>
      ) : (
        <div className="space-y-2">
          {entries.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
              {item.category && <p className="text-xs text-amber-300">{item.category}</p>}
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-400">{item.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
