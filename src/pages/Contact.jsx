/** @format */

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="section">
      <div className="container contact-box">
        <h1 className="section__title">Get Started with Blogify</h1>
        <p className="section__subtitle">
          Have a question or want to publish your stories? Send us a message.
        </p>

        {sent && (
          <div className="alert-success">
            Xabaringiz yuborildi! Tez orada bog‘lanamiz.
          </div>
        )}

        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            Name
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Message
            <textarea
              rows="4"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us about your blog..."
            />
          </label>

          <button type="submit" className="btn btn--primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
