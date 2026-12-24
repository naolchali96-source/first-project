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
        <h1 className="text-2xl font-bold tracking-tight">{heading}</h1>
        <p className="text-sm text-rose-200/70">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="fn-card space-y-3">
        {categories && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="fn-input"
          >
            {categories.map((c) => (
              <option key={c} value={c} className="bg-[#1d070c] text-rose-50">
                {c}
              </option>
            ))}
          </select>
        )}

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={titlePlaceholder}
          className="fn-input"
        />

        <textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={bodyPlaceholder}
          className="fn-input"
        />

        <button className="fn-btn">{buttonLabel}</button>
      </form>

      {entries.length === 0 ? (
        <p className="text-sm text-rose-200/50">Nothing submitted here yet.</p>
      ) : (
        <div className="space-y-2">
          {entries.map((item) => (
            <div key={item.id} className="fn-card">
              {item.category && <p className="text-xs text-rose-300">{item.category}</p>}
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-rose-200/70">{item.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
