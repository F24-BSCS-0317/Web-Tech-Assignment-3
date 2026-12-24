import { useState } from "react";
import useStored from "../hooks/useStored.js";

// Searchable table with add, edit and delete. Fields are column names.
export default function Records({ name, fields, seed }) {
  const [rows, setRows] = useStored(name, seed.map((values, id) => ({ id, values })));
  const [draft, setDraft] = useState(null);
  const [query, setQuery] = useState("");
  const blank = () => ({ id: Date.now(), values: fields.map(() => "") });

  function save(e) {
    e.preventDefault();
    const exists = rows.some((r) => r.id === draft.id);
    setRows(exists ? rows.map((r) => (r.id === draft.id ? draft : r)) : [...rows, draft]);
    setDraft(null);
  }

  return (
    <div className="panel">
      <div className="toolbar">
        <input placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="primary" onClick={() => setDraft(blank())}>Add new</button>
      </div>
      {draft && (
        <form className="toolbar" onSubmit={save}>
          {fields.map((f, i) => (
            <input key={f} required placeholder={f} value={draft.values[i]}
              onChange={(e) => setDraft({ ...draft, values: draft.values.map((v, j) => (j === i ? e.target.value : v)) })} />
          ))}
          <button className="primary">Save</button>
          <button type="button" onClick={() => setDraft(null)}>Cancel</button>
        </form>
      )}
      <div className="scroll">
        <table>
          <thead><tr>{fields.map((f) => <th key={f}>{f}</th>)}<th>Actions</th></tr></thead>
          <tbody>
            {rows.filter((r) => r.values.join(" ").toLowerCase().includes(query.toLowerCase())).map((r) => (
              <tr key={r.id}>
                {r.values.map((v, i) => <td key={i}>{v}</td>)}
                <td>
                  <button className="link" onClick={() => setDraft(r)}>Edit</button>
                  <button className="link danger" onClick={() => setRows(rows.filter((x) => x.id !== r.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
