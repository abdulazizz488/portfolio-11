import { useState } from "react";
import "../styles/ContactForm.css";

function ContactForm({ onMessageSent }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.message) {
      setError("Semua field wajib diisi!");
      return;
    }

    const newMessage = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      message: form.message,
      date: new Date().toLocaleDateString("id-ID"),
    };

    const existing = JSON.parse(localStorage.getItem("guestbook") || "[]");
    existing.push(newMessage);
    localStorage.setItem("guestbook", JSON.stringify(existing));

    setForm({ name: "", email: "", message: "" });

    if (onMessageSent) onMessageSent();
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Kirim Pesan</h2>
      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="name">Nama</label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Masukkan nama Anda"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Masukkan email Anda"
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Pesan</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tulis pesan Anda"
          rows="5"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Kirim
      </button>
    </form>
  );
}

export default ContactForm;
