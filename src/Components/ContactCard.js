import React from "react";

function ContactCard({ contact }) {
  return (
    <div className="contact-card">
      <img
        src={contact.avatar}
        alt={contact.name}
        className="avatar"
      />

      <h2>{contact.name}</h2>

      <p><strong>Job Title:</strong> {contact.title}</p>

      <p><strong>Company:</strong> {contact.company}</p>

      <p><strong>Phone:</strong> {contact.phone}</p>

      <p><strong>Email:</strong> {contact.email}</p>

      <p>{contact.description}</p>
    </div>
  );
}

export default ContactCard;