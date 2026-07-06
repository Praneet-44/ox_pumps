"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-8 text-center"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="font-display font-bold text-2xl text-ox-navy mb-2">
          Message Sent!
        </h3>
        <p className="text-ox-gray-600">
          Thank you for contacting OX Pumps. We will respond within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
      <h3 className="font-display font-bold text-2xl text-ox-navy mb-2">Send us a Message</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-ox-gray-800 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-ox-gray-200 focus:border-ox-red focus:ring-2 focus:ring-ox-red/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ox-gray-800 mb-1.5">
            Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-ox-gray-200 focus:border-ox-red focus:ring-2 focus:ring-ox-red/20 outline-none transition-all"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-ox-gray-800 mb-1.5">
            Phone *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-ox-gray-200 focus:border-ox-red focus:ring-2 focus:ring-ox-red/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ox-gray-800 mb-1.5">
            Subject
          </label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-ox-gray-200 focus:border-ox-red focus:ring-2 focus:ring-ox-red/20 outline-none transition-all"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-ox-gray-800 mb-1.5">
          Message *
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-ox-gray-200 focus:border-ox-red focus:ring-2 focus:ring-ox-red/20 outline-none transition-all resize-none"
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send className="w-4 h-4" />
        Send Message
      </button>
    </form>
  );
}
