import React, {useState} from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";

export default function App() {
	const [authors, setAuthors] = useState([]);
  return (
    <div style={{ padding: 20, fontFamily: "Arial,Helvetica,sans-serif" }}>
      <h1>API BookAuthor - Client (fetch)</h1>
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
        <Authors authors = {authors} setAuthors = {setAuthors} />
        <Books authors = {authors}/>
      </div>
    </div>
  );
}
