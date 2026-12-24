export default function OverviewPage({ user, announcementsCount, teachersCount, onNavigate }) {
  const stats = [
    { icon: "📅", value: "5", label: "School Days" },
    { icon: "👨‍🏫", value: String(teachersCount), label: "Teacher Profiles" },
    { icon: "📢", value: String(announcementsCount), label: "Announcements" },
    { icon: "💬", value: "24/7", label: "School Connection" },
  ];

  const quickLinks = [
    { id: "timetable", icon: "📅", title: "School Timetable", desc: "Check your weekly lessons." },
    { id: "teachers", icon: "👨‍🏫", title: "Teacher Profiles", desc: "Meet your teachers." },
    { id: "report", icon: "⚑", title: "Report a Problem", desc: "Share an issue with school." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome to your student space, {user.name} 👋</h1>
        <p className="text-sm text-slate-400">
          Check your timetable, learning resources and school announcements.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-lg">{s.icon}</p>
            <p className="mt-1 text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-slate-300">⚡ Quick Access</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {quickLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-4 text-left hover:border-amber-400/60 transition"
            >
              <p className="text-lg">{item.icon}</p>
              <p className="mt-1 font-semibold">{item.title}</p>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
