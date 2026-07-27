import React, { useState } from "react";
import ContactForm from "./Components/ContactForm";
import ContactList from "./Components/ContactList";
import "./styles.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  const addContact = (contact) => {
    setContacts([...contacts, contact]);
  };

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>React Contact Cards Manager</h1>

      <input
        type="text"
        className="search"
        placeholder="Search by name or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ContactForm addContact={addContact} />

      <ContactList contacts={filteredContacts} />
    </div>
  );
}

export default App;