import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // 🔥 Send to your backend (Node/MERN email API)
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="pt-28 px-6 max-w-6xl mx-auto pb-20">
      {/* Header */}
      <h1 className="text-4xl font-bold text-blue-900">Contact Us</h1>
      <p className="mt-4 text-gray-600 max-w-xl">
        Have questions or need assistance? Send us a message and our team will get back to you shortly.
      </p>

      <div className="grid lg:grid-cols-2 gap-12 mt-12">
        
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg border border-gray-100 rounded-2xl p-8 space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full p-3 border rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full p-3 border rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Write your message..."
              className="w-full p-3 border rounded-xl border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-800 transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info Card */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-10 space-y-6">
          <div className="flex items-start gap-4">
            <Mail className="text-blue-900 w-6 h-6" />
            <div>
              <h4 className="font-semibold text-blue-900">Email</h4>
              <p className="text-gray-600">info@cafirm.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="text-blue-900 w-6 h-6" />
            <div>
              <h4 className="font-semibold text-blue-900">Phone</h4>
              <p className="text-gray-600">+91 9876543210</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <MapPin className="text-blue-900 w-6 h-6" />
            <div>
              <h4 className="font-semibold text-blue-900">Office Address</h4>
              <p className="text-gray-600">
                2nd Floor, ABC Tower, Mumbai, India
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
