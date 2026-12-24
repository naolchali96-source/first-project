export default function FollowUpsPage({ items }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">◷ My Follow-ups</h1>
        <p className="text-sm text-rose-200/70">
          Track your submitted messages, ideas and reports.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-rose-200/50">You have no submissions yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="fn-card">
              <p className="text-xs uppercase tracking-wider text-rose-300">
                {item.type}
                {item.category ? ` · ${item.category}` : ""}
              </p>
              <p className="mt-1 font-semibold">{item.title}</p>
              <p className="text-sm text-rose-200/70">{item.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
