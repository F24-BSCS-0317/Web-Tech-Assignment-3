import { useState } from "react";
import useStored from "../hooks/useStored.js";

export function Todo() {
  const [tasks, setTasks] = useStored("todo", [{ id: 1, text: "Submit assignment", done: false }]);
  const [text, setText] = useState("");
  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  }
  return (
    <div className="panel stack">
      <form className="toolbar" onSubmit={add}>
        <input placeholder="New task" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="primary">Add task</button>
      </form>
      {tasks.map((t) => (
        <div key={t.id} className="row">
          <input type="checkbox" checked={t.done} onChange={() => setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
          <span className={t.done ? "done" : ""}>{t.text}</span>
          <button className="link danger" onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export function Chat() {
  const [messages, setMessages] = useStored("chat", [{ mine: false, text: "Hi! How is the project going?" }]);
  const [text, setText] = useState("");
  function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setMessages([...messages, { mine: true, text }]);
    setText("");
  }
  return (
    <div className="panel stack">
      {messages.map((m, i) => <div key={i} className={m.mine ? "bubble mine" : "bubble"}>{m.text}</div>)}
      <form className="toolbar" onSubmit={send}>
        <input placeholder="Type a message" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="primary">Send</button>
      </form>
    </div>
  );
}

export function Authentication() {
  const [user, setUser] = useStored("user", "");
  const [email, setEmail] = useState("");
  if (user) return (
    <div className="panel stack">Signed in as {user}
      <button className="primary" onClick={() => setUser("")}>Sign out</button>
    </div>
  );
  return (
    <form className="panel stack" onSubmit={(e) => { e.preventDefault(); setUser(email); }}>
      <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Password<input type="password" required minLength={6} /></label>
      <button className="primary">Sign in</button>
      <small>Demo only: the password is not checked against a server.</small>
    </form>
  );
}

export function Widgets() {
  const count = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key))?.length ?? fallback; } catch { return fallback; }
  };
  return (
    <section className="grid">
      {[["Contacts", count("contacts", 8)], ["Tasks", count("todo", 1)], ["Messages", count("chat", 1)], ["Invoices", count("Invoices", 2)]].map(([label, n]) => (
        <div key={label} className="card"><h2>{n}</h2><p>{label}</p></div>
      ))}
    </section>
  );
}
