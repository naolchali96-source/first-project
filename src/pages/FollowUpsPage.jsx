export default function FollowUpsPage({ items }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">◷ My Follow-ups</h1>
        <p className="text-sm text-slate-400">
          Track your submitted messages, ideas and reports.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">You have no submissions yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase tracking-wider text-amber-300">
                {item.type}
                {item.category ? ` · ${item.category}` : ""}
              </p>
              <p className="mt-1 font-semibold">{item.title}</p>
              <p className="text-sm text-slate-400">{item.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
