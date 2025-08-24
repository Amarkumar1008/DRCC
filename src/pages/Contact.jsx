import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

function Contact() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-blue-600">Contact Us</h2>
        <p className="mt-2 text-gray-600">
          Have questions? We’d love to hear from you. Get in touch with us!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-4 bg-white shadow p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Reach Us</h3>
          <p className="flex items-center gap-3 text-gray-700">
            <Mail className="text-blue-600" size={20} /> support@collegekhojo.com
          </p>
          <p className="flex items-center gap-3 text-gray-700">
            <Phone className="text-green-600" size={20} /> +91-9876543210
          </p>
          <p className="flex items-center gap-3 text-gray-700">
            <MapPin className="text-red-600" size={20} /> New Delhi, India
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Send a Message</h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            ></textarea>
            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Send size={18} /> Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
