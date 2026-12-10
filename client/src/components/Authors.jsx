import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function load() {
    // 2. Start loading
    setIsLoading(true);
    setError(null); // Reset errors on new load

    try {
      const data = await api.getAuthors();
      setAuthors(data);
    } catch (e) {
      setError(e.message); // Save error to display in UI
    } finally {
      // 3. Stop loading (runs whether the request succeeds OR fails)
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function create(e) {
    e.preventDefault();
	if (name.trim() === "")
		{
			setError("Field name cannot be empty.");
			return;
		}
    try {
		setError(null);
      	const a = await api.createAuthor({ name });
      	setName("");
      	setAuthors((prev) => [a, ...prev]);
    } catch (e) {
      setError(e.message);
    }
  }

  return (	
    <div style={{ width: 360 }}>
      <h2>Authors</h2>
      {isLoading && <div>Loading authors…</div>}
      {error && <div style={{ color: "red" }}>Error: {error}</div>}
      <form onSubmit={create} style={{ marginBottom: 10 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New author name"
        />
        <button type="submit">Create</button>
      </form>
      <ul>
		{authors.length === 0 && !isLoading? 
			<li>The list is empty</li> :
        	authors.map((a) => (
          	<li key={a._id}>
            	<strong>{a.name}</strong> — <code>{a._id}</code>
          	</li>
       	 ))}
      </ul>
    </div>
  );
}
