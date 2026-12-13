import React, {useState} from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";

export default function App() {
	const [authors, setAuthors] = useState([]);
	const [authorSelect, setAuthorSelect] = useState("");
  return (
    <div className="app">
      <h1>API BookAuthor - Client (fetch)</h1>
      <div className="appContent">
        <Authors authors = {authors} setAuthors = {setAuthors}  authorSelect = {authorSelect} setAuthorSelect = {setAuthorSelect}/>
        <Books authors = {authors} authorSelect = {authorSelect}/>
      </div>
    </div>
  );
}
