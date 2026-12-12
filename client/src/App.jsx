import React, {useState} from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";

export default function App() {
	const [authors, setAuthors] = useState([]);
	const [authorSelect, setAuthorSelect] = useState("");
  return (
    <div style={{ padding: 20, fontFamily: "Arial,Helvetica,sans-serif" }}>
      <h1>API BookAuthor - Client (fetch)</h1>
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
        <Authors authors = {authors} setAuthors = {setAuthors}  authorSelect = {authorSelect} setAuthorSelect = {setAuthorSelect}/>
        <Books authors = {authors} authorSelect = {authorSelect}/>
      </div>
    </div>
  );
}
