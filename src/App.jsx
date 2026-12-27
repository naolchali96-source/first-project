import './App.css';
import { useState, useEffect } from "react";
const CREATOR_CODE = "CHANGE-THIS-123";
const ROLES = ["Student", "Parent", "Teacher", "Director", "President"];
const STAFF = ["Teacher", "Director", "President"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const TIMES = ["8:00-8:45", "8:45-9:30", "9:30-10:15", "10:15-10:45", "10:45-11:30", "11:30-12:15"];
const TIMETABLE = Object.fromEntries(Object.entries({
  Monday: "Mathematics,English,Biology,Break,Physics,ICT",
  Tuesday: "Chemistry,Mathematics,English,Break,Geography,ICT",
  Wednesday: "English,Physics,Mathematics,Break,Chemistry,Biology",
  Thursday: "History,Biology,ICT,Break,Mathematics,English",
  Friday: "Geography,Chemistry,Physics,Break,English,Mathematics",
}).map(([day, list]) => [day, list.split(",").map((s, i) =>
  [TIMES[i], s, ["Mr sisay", "Mr elias", "Mr eyob", "-", "Mr amanuel", "Mr kassaye"][i]])]));
const TEACHERS = [
  { name: "Mr. Sisay", subject: "Mathematics" },
  { name: "Mr. Elias", subject: "English" },
  { name: "Mr. Eyob", subject: "Biology" },
  { name: "Mr. Amanuel", subject: "Physics" },
  { name: "Mr. Kassaye", subject: "ICT" },
  { name: "Ms. Hanna", subject: "History" },
  { name: "Mr. Dawit", subject: "Chemistry" },
];

const DEMO = ROLES.map((role) => ({ name: "Demo " + role, email: role.toLowerCase() + "@fixnest.demo", password: role + "123", role, status: "approved" }));
const NEWS = [
  { title: "Welcome to FIX NEST", text: "Welcome to your digital school community.", date: "School Community" },
  { title: "Check Your Timetable", text: "Visit the timetable page to see your weekly schedule.", date: "Academic Information" },
  { title: "Share Your Ideas", text: "Your ideas matter. Help improve school life.", date: "Student Voice" },
];
const PAGES = [
  ["overview", "Overview", "🏠", ROLES], ["timetable", "Timetable", "📅", ["Student"]],
  ["teachers", "Teachers", "👩‍🏫", ROLES], ["messages", "Messages", "✉️", ROLES],
  ["announcements", "Announcements", "📢", ROLES], ["academic", "Academic Corner", "📚", ["Student"]],
  ["ideas", "Ideas & Suggestions", "💡", ["Student", "Parent"]], ["report", "Report a Problem", "🚩", ["Student", "Parent"]],
  ["followups", "My Follow-ups", "🕘", ["Student", "Parent"]], ["director", "Director Portal", "🏫", ["Director"]],
  ["president", "President Portal", "👑", ["President"]], ["approvals", "Approvals", "🔐", ["Creator"]],
];
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem("fixnest_" + key)) ?? initial; } catch { return initial; }
  });
  return [value, (next) => {
    setValue(next);
    try { window.localStorage.setItem("fixnest_" + key, JSON.stringify(next)); } catch {}
  }];
}

const input = "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-500 outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600";
const btn = "rounded-full bg-red-700 px-6 py-2 text-sm font-medium text-white hover:bg-red-800 hover:shadow-md";
const Card = ({ title, children }) => (
  <section className="rounded-2xl border border-gray-200 bg-white p-5">
    {title && <h2 className="mb-3 text-base font-medium">{title}</h2>}{children}
  </section>
);
const List = ({ items, empty = "Nothing here yet." }) => items.length ? (
  <ul className="divide-y divide-gray-100">{items.map((x, i) => (
    <li key={i} className="py-3">
      <p className="text-sm font-medium">{x.title}</p>
      <p className="text-sm text-gray-600">{x.text}</p>
      <p className="mt-1 text-xs text-gray-500">{x.meta}</p>
    </li>))}
  </ul>
) : <p className="text-sm text-gray-500">{empty}</p>;

function Composer({ title, fields, action, onSend, initial = {} }) {
  const [v, setV] = useState(initial);
  return (
    <Card title={title}>
      <div className="space-y-3">
        {fields.map(([key, label, type, options]) => {
          const props = { className: input, "aria-label": label, placeholder: label, value: v[key] || "", onChange: (e) => setV({ ...v, [key]: e.target.value }) };
          if (type === "area") return <textarea key={key} rows="4" {...props} />;
          if (type === "select") return <select key={key} {...props}><option value="">{label}</option>{options.map((o) => <option key={o}>{o}</option>)}</select>;
          return <input key={key} {...props} />;
        })}
        <button className={btn} onClick={() => { if (fields.every(([k]) => v[k]?.trim())) { onSend(v); setV({}); } }}>{action}</button>
      </div>
    </Card>
  );
}

function Login({ accounts, setAccounts, onLogin, say }) {
  const [signup, setSignup] = useState(false);
  const [show, setShow] = useState(false);
  const [f, setF] = useState({ role: "Student", name: "", email: "", password: "", code: "" });
  const bind = (k) => ({ className: input, "aria-label": k, value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) });
  const submit = () => {
    const email = f.email.trim().toLowerCase();
    if (!email.includes("@") || !f.password) return say("Enter a valid email and password.");
    if (signup) {
      if (!f.name.trim() || f.password.length < 6) return say("Enter your name and a password of 6+ characters.");
      if (accounts.some((a) => a.email === email)) return say("This email already has an account.");
      const status = STAFF.includes(f.role) ? "pending" : "approved";
      setAccounts([...accounts, { name: f.name.trim(), email, password: f.password, role: f.role, status }]);
      setSignup(false);
      return say(status === "pending" ? "Submitted. A creator must approve your account." : "Account created. You can sign in now.");
    }
    const a = accounts.find((x) => x.email === email && x.password === f.password);
    if (!a) return say("Incorrect email or password.");
    if (a.status !== "approved") return say(a.status === "pending" ? "Your registration is awaiting approval." : "Your registration was not approved.");
    onLogin(a);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 text-gray-900">
      <div className="w-full max-w-md space-y-3 rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="text-4xl">🔥</div>
          <h1 className="text-2xl">{signup ? "Create your account" : "Sign in"}</h1>
          <p className="text-sm text-gray-600">to continue to FIX NEST</p>
        </div>
        {signup && <input {...bind("name")} placeholder="Full name" />}
        <select {...bind("role")}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
        <input {...bind("email")} type="email" placeholder="Email" />
        <input {...bind("password")} type={show ? "text" : "password"} placeholder="Password" onKeyDown={(e) => e.key === "Enter" && submit()} />
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password
        </label>
        <div className="flex items-center justify-between">
          <button className="text-sm font-medium text-red-700" onClick={() => setSignup(!signup)}>{signup ? "Sign in instead" : "Create account"}</button>
          <button className={btn} onClick={submit}>{signup ? "Sign up" : "Sign in"}</button>
        </div>
        <details className="border-t pt-3 text-sm text-gray-600">
          <summary className="cursor-pointer">Creator approval panel</summary>
          <div className="mt-2 flex gap-2">
            <input {...bind("code")} type="password" placeholder="Creator code" />
            <button className={btn} onClick={() => f.code === CREATOR_CODE ? onLogin({ name: "Creator", role: "Creator" }) : say("Access denied.")}>Open</button>
          </div>
        </details>
      </div>
    </div>
  );
}

export default function App() {
  const [saved, setAccounts] = useStored("accounts", DEMO);
  const accounts = [...saved, ...DEMO.filter((d) => !saved.some((a) => a.email === d.email))];
  const [news, setNews] = useStored("announcements", NEWS);
  const [posts, setPosts] = useStored("posts", []);
  const [plans, setPlans] = useStored("timetables", {});
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("overview");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [day, setDay] = useState("Monday");
  const [to, setTo] = useState("");
  const [marks, setMarks] = useState({ first: "", target: "" });
  const [toast, setToast] = useState("");
  const say = (m) => { setToast(m); setTimeout(() => setToast(""), 3500); };
  const snackbar = toast && <div role="status" className="fixed bottom-4 left-4 right-4 z-50 rounded-lg bg-gray-900 px-4 py-3 text-sm text-white sm:right-auto">{toast}</div>;
const [loading, setLoading] = useState(true);


const [fading, setFading] = useState(false);

useEffect(() => {
  const fadeTimer = setTimeout(() => setFading(true), 2000);
  const removeTimer = setTimeout(() => setLoading(false), 2800);
  return () => {
    clearTimeout(fadeTimer);
    clearTimeout(removeTimer);
  };
}, []);
  if (!user) return <>
  {loading && (
  <div className={fading ? "preloader fade-out" : "preloader"}>
    <div className="flame">🔥</div>
    <p>FIX NEST</p>
  </div>
)}
    <Login accounts={accounts} setAccounts={setAccounts} say={say} onLogin={(a) => { setUser(a); setPage(a.role === "Creator" ? "approvals" : "overview"); setQuery(""); setTo(""); }} />
    {snackbar}
  </>;

  const { role, name } = user;
  const nav = PAGES.filter((p) => p[3].includes(role));
  const go = (p) => { setPage(p); setOpen(false); setQuery(""); };
  const match = (s) => s.toLowerCase().includes(query.toLowerCase());
  const approved = accounts.filter((a) => a.status === "approved");
  const teachers = [...TEACHERS, ...approved.filter((a) => a.role === "Teacher").map((a) => ({ name: a.name, subject: "School Teacher" }))];
  const leaders = ["Director", "President"].filter((r) => r !== role).flatMap((r) => {
    if (r === "President" && role !== "Director") return [];
    const found = approved.filter((a) => a.role === r).map((a) => a.name);
    return found.length ? found : ["School " + r];
  });
  const message = (who) => { setTo(who); go("messages"); };
  const show = (list) => list.map((x) => ({ title: x.title, text: x.text, meta: `${x.date} · ${x.user} (${x.role}) → ${x.to} · Submitted` }));
  const send = (type, v, recipient) => {
    setPosts([{ ...v, type, to: recipient, user: name, role, date: new Date().toLocaleString() }, ...posts]);
    say("Sent to " + recipient + ".");
  };
  const newsItems = news.filter((n) => match(n.title + n.text)).map((n) => ({ title: n.title, text: n.text, meta: n.author ? `${n.date} · By ${n.author}` : n.date }));
  const toLeader = (r) => posts.filter((p) => p.type === "message" && (p.to === "School " + r || accounts.some((a) => a.role === r && a.name === p.to)));
  const fields = [["title", "Title"], ["text", "Description", "area"]];
  const rows = plans[name]?.[day] || TIMETABLE[day];
  const needed = 2 * marks.target - marks.first;
  const valid = [marks.first, marks.target].every((m) => m !== "" && m >= 0 && m <= 100);

  const teacherGrid = (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {teachers.filter((t) => match(t.name + t.subject)).map((t) => (
        <Card key={t.name}>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 font-medium text-red-800">{(t.name.split(" ").pop()?.[0] || t.name[0]).toUpperCase()}</div>
            <div><h3 className="font-medium">{t.name}</h3><p className="text-sm text-gray-600">{t.subject}</p></div>
          </div>
          <button className="mt-4 text-sm font-medium text-red-700" onClick={() => message(t.name)}>Send message</button>
        </Card>))}
    </div>
  );

  const views = {
    overview: <>
      <div className="rounded-3xl bg-red-50 p-6"><h2 className="text-2xl">Welcome, {name} 👋</h2><p className="text-gray-600">Your school. Your community.</p></div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[[5, "School days"], [teachers.length, "Teacher profiles"], [news.length, "Announcements"], ["24/7", "School connection"]].map(([n, l]) => (
          <Card key={l}><p className="text-3xl">{n}</p><p className="text-sm text-gray-600">{l}</p></Card>))}
      </div>
      <Card title="Latest announcements"><List items={newsItems.slice(0, 3)} /></Card>
    </>,
    timetable: <Card title="My preferred study plan">
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {DAYS.map((d) => <button key={d} onClick={() => setDay(d)} className={`rounded-full border px-4 py-1 text-sm ${d === day ? "border-red-700 bg-red-50 text-red-800" : "border-gray-300"}`}>{d.slice(0, 3)}</button>)}
      </div>
      {rows.map((r, i) => (
        <div key={day + i} className="mb-2 grid grid-cols-3 gap-2">
          {["Time", "Subject", "Teacher"].map((label, j) => (
            <input key={j} aria-label={label} className={input} value={r[j]} onChange={(e) =>
              setPlans({ ...plans, [name]: { ...plans[name], [day]: rows.map((row, a) => row.map((c, b) => a === i && b === j ? e.target.value : c)) } })} />))}
        </div>))}
        </Card>,
    teachers: <>{teacherGrid}<button className={btn} onClick={() => message(leaders[0])}>Message school leadership</button></>,
    messages: <>
      <Composer key={to} title="New message" action="Send" initial={{ to, title: to && "Message for " + to }}
        fields={[["to", "Recipient", "select", [...new Set([...teachers.map((t) => t.name), ...leaders])].filter((n) => n !== name)], ["title", "Subject"], ["text", "Message", "area"]]}
        onSend={({ to: who, ...v }) => send("message", v, who)} />
      <Card title="Inbox and sent"><List items={show(posts.filter((p) => p.type === "message" && (p.user === name || p.to === name)))} /></Card>
    </>,
    announcements: <>
      {["Teacher", "Director"].includes(role) && <Composer title="Publish an announcement" action="Publish" fields={fields}
        onSend={(v) => { setNews([{ ...v, author: name, date: new Date().toLocaleString() }, ...news]); say("Published."); }} />}
      <Card title="School announcements"><List items={newsItems} /></Card>
    </>,
    academic: <>
      <Card title="Second-quarter target calculator">
        <div className="grid gap-3 sm:grid-cols-2">
          {[["first", "First-quarter mark"], ["target", "Target two-quarter average"]].map(([k, l]) => (
            <input key={k} type="number" min="0" max="100" aria-label={l} placeholder={l} className={input} value={marks[k]} onChange={(e) => setMarks({ ...marks, [k]: e.target.value })} />))}
        </div>
        <p className="mt-3 text-sm">{!valid ? "Enter two marks between 0 and 100." : needed > 100 ? `You’d need ${needed.toFixed(1)}/100, above the maximum. Try a lower target.` : needed <= 0 ? "You’ve already secured this target." : `You need at least ${needed.toFixed(1)}/100 in the second quarter.`}</p>
      </Card>
      {valid && <Card title="Tips to reach your goal"><p className="text-sm text-gray-600">{needed > 90 ? "Set small daily goals, ask for extra practice, and review every mistake in timed tests." : needed > 75 ? "Focus on your weakest topics, follow a weekly plan, and ask for feedback." : needed > 50 ? "Keep a steady routine, summarize lessons, and teach a friend." : "Revise regularly, try past papers, and help classmates."}</p></Card>}
    </>,
    ideas: <>
      <Composer key="idea" title="Send an idea to the School President" action="Submit idea" fields={fields} onSend={(v) => send("idea", v, "School President")} />
      <Card title="My ideas"><List items={show(posts.filter((p) => p.type === "idea" && p.user === name))} /></Card>
    </>,
    report: <Composer key="report" title="Report a problem to the Director" action="Submit report"
      fields={[["category", "Category", "select", ["Classroom", "Facilities", "Technology", "Safety", "Other"]], ...fields]}
      onSend={(v) => send("report", v, "School Director")} />,
    followups: <Card title="My submissions"><List items={show(posts.filter((p) => p.user === name))} /></Card>,
    director: <>
      <Card title={`Problem reports (${posts.filter((p) => p.type === "report").length})`}><List items={show(posts.filter((p) => p.type === "report"))} /></Card>
      <Card title="Messages to the Director"><List items={show(toLeader("Director"))} /></Card>
      <Card title={`Staff directory (${accounts.filter((a) => STAFF.includes(a.role) && a.status === "pending").length} pending)`}><List items={approved.filter((a) => STAFF.includes(a.role)).map((a) => ({ title: a.name, text: a.email, meta: a.role }))} /></Card>
      <button className={btn} onClick={() => message(leaders[0])}>Message the President</button>
      {teacherGrid}
    </>,
    president: <>
      <Card title="Ideas and suggestions"><List items={show(posts.filter((p) => p.type === "idea"))} /></Card>
      <Card title="Messages to the President"><List items={show(toLeader("President"))} /></Card>
    </>,
    approvals: <Card title="Staff registrations">
      {accounts.filter((a) => STAFF.includes(a.role)).map((a) => (
        <div key={a.email} className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 py-3">
          <div><p className="text-sm font-medium">{a.name} · {a.role}</p><p className="text-xs text-gray-500">{a.email} · {a.status}</p></div>
          {a.status === "pending" && <div className="flex gap-2">
            {["approved", "rejected"].map((s) => <button key={s} className={s === "approved" ? btn : "px-4 text-sm font-medium text-red-700"}
              onClick={() => setAccounts(accounts.map((x) => x.email === a.email ? { ...x, status: s } : x))}>{s === "approved" ? "Approve" : "Reject"}</button>)}
          </div>}
        </div>))}
    </Card>,
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-4">
        <button aria-label="Menu" className="rounded-full p-2 text-xl hover:bg-gray-100 md:hidden" onClick={() => setOpen(!open)}>☰</button>
        <span className="hidden w-56 text-xl sm:block">🔥 FIX NEST</span>
        <input type="search" aria-label="Search" placeholder="Search teachers and announcements" value={query}
          onChange={(e) => { setQuery(e.target.value); if (!["teachers", "announcements", "overview"].includes(page) && role !== "Creator") setPage("announcements"); }}
          className="min-w-0 max-w-2xl flex-1 rounded-full bg-gray-100 px-5 py-3 text-sm text-gray-900 outline-none focus:bg-white focus:shadow-md" />
        <div title={`${name} (${role})`} className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-700 font-medium text-white">{name[0].toUpperCase()}</div>
      </header>
      <div className="flex">
        <nav className={`${open ? "block" : "hidden"} fixed bottom-0 top-16 z-10 w-64 overflow-y-auto bg-white p-3 shadow-lg md:sticky md:block md:h-screen md:shrink-0 md:bg-transparent md:shadow-none`}>
          {nav.map(([id, label, icon]) => (
            <button key={id} onClick={() => go(id)} className={`flex w-full items-center gap-4 rounded-full px-5 py-2 text-left text-sm ${page === id ? "bg-red-100 font-medium text-red-900" : "hover:bg-gray-100"}`}>
              <span>{icon}</span>{label}
            </button>))}
          <button className="mt-4 w-full border-t px-5 py-3 text-left text-sm" onClick={() => { setUser(null); setOpen(false); }}>Sign out</button>
        </nav>
        <main className="mx-auto min-w-0 max-w-5xl flex-1 space-y-4 p-4 md:p-6">
          <h1 className="text-2xl">{nav.find((p) => p[0] === page)?.[1]}</h1>
          {views[page]}
        </main>
      </div>
      {snackbar}
    </div>
  );
}