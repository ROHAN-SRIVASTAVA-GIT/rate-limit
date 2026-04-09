import { useState } from "react";
import { sendContact } from "../api/contactApi";

export default function ContactForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    contactNumber: "",
    purpose: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.contactNumber || !form.purpose || !form.description) {
      return "All fields are required";
    }
    if (!form.email.includes("@")) {
      return "Invalid email";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      await sendContact(form);

      setSuccess("Message sent successfully ✅");

      setForm({
        name: "",
        email: "",
        contactNumber: "",
        purpose: "",
        description: ""
      });

    } catch (err) {
      setError("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">Contact Us</h2>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-2">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input name="name" value={form.name} onChange={handleChange}
            placeholder="Name"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"/>

          <input name="email" value={form.email} onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"/>

          <input name="contactNumber" value={form.contactNumber} onChange={handleChange}
            placeholder="Contact Number"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"/>

          <input name="purpose" value={form.purpose} onChange={handleChange}
            placeholder="Purpose"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"/>

          <textarea name="description" value={form.description} onChange={handleChange}
            placeholder="Description"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"/>

          <button
            disabled={loading}
            className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>
    </div>
  );
}