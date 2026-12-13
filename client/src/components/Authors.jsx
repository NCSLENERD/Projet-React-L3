import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Authors({authors, setAuthors, authorSelect, setAuthorSelect}) {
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
    <div className="authorContent">
      <h2>Authors</h2>
      {isLoading && <div>Loading authors…</div>}
      {error && <div className="error">Error: {error}</div>}
      <form className="form" onSubmit={create}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New author name"
        />
        <button type="submit">Create</button>
      </form>
	  <fieldset className="fieldsetAuthor">
		<legend>Authors--Select to filter</legend>
		<label>
			<input type="radio"
			name="author"
			checked= {authorSelect === ""}
			onChange = { () => setAuthorSelect("")}
			/>
			Tous
		 </label>
		{authors.length === 0 && !isLoading? 
			<p>The list is empty</p> :
        	authors.map((a) => (
          	<label key={a._id} >
				<input type="radio" 
			  name="author"
              checked={authorSelect ===  a._id }
              onChange = {() => setAuthorSelect(a._id)}
              />
            	<strong>{a.name}</strong>
          	</label>))
       	 }
		 </fieldset>
    </div>
  );
}
