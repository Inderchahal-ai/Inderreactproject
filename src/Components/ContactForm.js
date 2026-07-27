import React, { useState } from "react";

function ContactForm({ addContact }) {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    company: "",
    phone: "",
    email: "",
    description: "",
    avatar: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addContact({
      ...formData,
      avatar:
  formData.avatar ||
  `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=0D8ABC&color=fff`
    });

    setFormData({
      name: "",
      title: "",
      company: "",
      phone: "",
      email: "",
      description: "",
      avatar: ""
    });
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="company"
        placeholder="Company"
        value={formData.company}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Short Description"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        type="text"
        name="avatar"
        placeholder="Avatar Image URL (Optional)"
        value={formData.avatar}
        onChange={handleChange}
      />

      <button type="submit">Add Contact</button>

    </form>
  );
}

export default ContactForm;