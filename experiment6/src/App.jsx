import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required.";
    else if (form.name.trim().length < 3)
      newErrors.name = "Name must be at least 3 characters.";

    if (!form.email.trim()) newErrors.email = "Email is required.";
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email))
        newErrors.email = "Enter a valid email address.";
    }

    if (!form.password) newErrors.password = "Password is required.";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setFormStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setFormStatus("Registration successful!");
      setForm({ name: "", email: "", password: "" });
    } else {
      setFormStatus("");
    }
  };

  return (
    <div className="page">
      <div className="box">
        <h1 className="title">Registration Form</h1>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <input
              className="input"
              id="name"
              name="name"
              type="text"
              placeholder="Enter Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <input
              className="input"
              id="email"
              name="email"
              type="email"
              placeholder="Enter Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <input
              className="input"
              id="password"
              name="password"
              type="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button className="btn" type="submit">
            Register
          </button>

          {formStatus && <div className="status">{formStatus}</div>}
        </form>
      </div>
    </div>
  );
}