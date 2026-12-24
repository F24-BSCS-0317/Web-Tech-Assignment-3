import { useState } from "react";
import ContactCard from "../components/ContactCard.jsx";
import seed from "../data/data.js";
import useStored from "../hooks/useStored.js";

const empty = { name: "", city: "", phone: "" };

export default function Contacts() {
  const [list, setList] = useStored("contacts", seed);
  const [query, setQuery] = useState("");
  const [profile, setProfile] = useState(null);
  const [draft, setDraft] = useState(null);

  function save(e) {
    e.preventDefault();
    if (draft.id) setList(list.map((c) => (c.id === draft.id ? draft : c)));
    else setList([...list, { ...draft, id: Date.now() }]);
    setProfile(null);
    setDraft(null);
  }

  if (draft) return (
    <form className="panel stack" onSubmit={save}>
      {Object.keys(empty).map((key) => (
        <label key={key}>{key}
          <input required value={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} />
        </label>
      ))}
      <button className="primary">Save contact</button>
      <button type="button" onClick={() => setDraft(null)}>Cancel</button>
    </form>
  );

  if (profile) return (
    <div className="single">
      <ContactCard {...profile} />
      <div className="toolbar">
        <button onClick={() => setProfile(null)}>Back</button>
        <button className="primary" onClick={() => setDraft(profile)}>Edit</button>
        <button className="danger" onClick={() => { setList(list.filter((c) => c.id !== profile.id)); setProfile(null); }}>Delete</button>
      </div>
    </div>
  );

  return (
    <>
      <div className="toolbar">
        <input placeholder="Search contacts" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="primary" onClick={() => setDraft(empty)}>Add contact</button>
      </div>
      <section className="grid">
        {list.filter((c) => `${c.name} ${c.city} ${c.phone}`.toLowerCase().includes(query.toLowerCase()))
          .map((c) => <ContactCard key={c.id} {...c} onView={() => setProfile(c)} />)}
      </section>
    </>
  );
}
