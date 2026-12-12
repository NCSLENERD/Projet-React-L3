import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Books({authors}) {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [authorsSelect, setAuthorsSelect] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading ] = useState(false);

  async function load() {
	setIsLoading(true);
	setError(null);
    try {
      const data = await api.getBooks();
      setBooks(data);
    } catch (e) {
      setError(e.message);
    } finally
	{
		setIsLoading(false);
	}
  }

  useEffect(() => {
    load();
  }, []);

  async function create(e) {
    e.preventDefault();
    try {
      // authors input: comma separated ids
      const authorsList = authorsInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
	  if (title.trim() === "")
	  {
			setError("Field title cannot be empty.");
			return;
	  }
	  setError(null);
      await api.createBook({ title, authors });
      setTitle("");
      setAuthorsInput("");
	  await load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div style={{ width: 640 }}>
      <h2>Books</h2>
	  {isLoading && <div>Loading books…</div>}
      {error && <div style={{ color: "red" }}>Error: {error}</div>}
      <form onSubmit={create} style={{ marginBottom: 10 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          style={{ width: 220 }}
        />
        <legend>Auteurs</legend>
        {
          authors.map((a) => (
            <label>
              <input type="checkbox" 
              value={a._id}
              checked={authorsSelect.includes(a._id)}
              onChange = {(e) => setAuthorsSelect(e.target.value)}
              />
                {a.name}
            </label>
        ))}
        <input
          value={authorsInput}
          onChange={(e) => setAuthorsInput(e.target.value)}
          placeholder="author ids (comma)"
          style={{ width: 300, marginLeft: 8 }}
        />
        <button type="submit">Create</button>
      </form>
      <button onClick={load}>Reload</button>
      <ul>
        {books.length === 0 && !isLoading? 
			<li>The list is empty</li> :
		books.map((b) => (
          <li key={b._id} style={{ marginTop: 8 }}>
            <strong>{b.title}</strong>
            <div>
              Authors:{" "}
              {b.authors && b.authors.length
                ? b.authors.map((a) => a.name || a._id).join(", ")
                : "No author associated"}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
