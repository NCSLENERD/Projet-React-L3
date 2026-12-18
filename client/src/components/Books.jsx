import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Books({authors, authorSelect}) {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [authorsSelect, setAuthorsSelect] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading ] = useState(false);
  let newBooks = [];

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
	  if (title.trim() === "")
	  {
			setError("Field title cannot be empty.");
			return;
	  }
	  setError(null);
      await api.createBook({ title, authors : authorsSelect });
      setTitle("");
	  setAuthorsSelect([]);
	  await load();
    } catch (e) {
      setError(e.message);
    } 
  }

  const filterBookByAuthor = () => 
	{
		authorSelect?
		newBooks = (books.filter((b) => (
			b.authors.some((a) => a._id === authorSelect)
		))) : newBooks = books;
	}
	

  
  filterBookByAuthor();
  return (
    <div className="bookContent">
      <h2>Books</h2>
	  {isLoading && <div>Loading books…</div>}
      {error && <div className="error">Error: {error}</div>}
      <form className="form" onSubmit={create}>
        <input
		  className="inputFormBook"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New book title"
        />
		<fieldset className="fieldsetBook">
			 <legend>Authors--Select Author(s)</legend>
        {
          authors.map((a) => (
            <label key={a._id}>
              <input type="checkbox" 
              checked={authorsSelect.includes(a._id)}
              onChange = { (e) => setAuthorsSelect(e.target.checked? [a._id,...authorsSelect] : authorsSelect.filter( (id) => id !== a._id))}
              />
                {a.name}
            </label>
        ))}
		</fieldset>
        <button type="submit">Create</button>
      </form>
      <button onClick={load}>Reload</button>
	  <h3 className="titleListBook">List of books </h3>
      <ul>
        {newBooks.length === 0 && !isLoading?  
			<li>The list is empty</li> :
		newBooks.map((b) => (
          <li className="listBook" key={b._id}>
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
