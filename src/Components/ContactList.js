import React from "react";
import ContactCard from "./ContactCard";

function ContactList({ contacts }) {
  if (contacts.length === 0) {
    return <h3 style={{ textAlign: "center" }}>No contacts found.</h3>;
  }

  return (
    <div className="contact-list">
      {contacts.map((contact, index) => (
        <ContactCard
          key={index}
          contact={contact}
        />
      ))}
    </div>
  );
}

export default ContactList;