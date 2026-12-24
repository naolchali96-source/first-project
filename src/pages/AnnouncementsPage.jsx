import { useState } from "react";

export default function AnnouncementsPage({ items, onPublish }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onPublish({ tag: "School Community", title: title.trim(), body: body.trim() });
    setTitle("");
    setBody("");
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">📢 School Announcements</h1>
        <p className="text-sm text-slate-400">Important school news and updates.</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Announcement title"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-amber-400"
        />
        <textarea
          rows={2}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write an update..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-amber-400"
        />
        <button className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition">
          Publish Announcement →
        </button>
      </form>

      <div className="space-y-3">
        {items.map((a, idx) => (
          <article key={`${a.title}-${idx}`} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-xs text-amber-300">{a.tag}</p>
            <h2 className="mt-1 font-semibold">📢 {a.title}</h2>
            <p className="mt-1 text-sm text-slate-400">{a.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
