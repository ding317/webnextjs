"use client";

import { useState } from 'react';

export default function Contact() {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      nama: formData.get('nama'),
      email: formData.get('email'),
      pesan: formData.get('pesan'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      setFeedback(result.message);
    } catch (error) {
      setFeedback('Terjadi kesalahan saat mengirim pesan.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-800 to-blue-900 flex items-center justify-center px-8">
      <div className="text-center text-white max-w-4xl">
        <h1 className="text-6xl font-bold mb-6 leading-tight" style={{ textShadow: "4px 4px 8px rgba(133, 109, 32, 0.5)" }}>
          Contact Us
        </h1>
        <p className="text-xl mb-8 opacity-90" style={{ textShadow: "4px 4px 8px rgba(9, 90, 145, 0.3)" }}>
          Get in touch with us for more information about Unity Project.
        </p>
        <section className="container mx-auto" id="contact" style={{ padding: "3rem 0" }}>
          <h2 style={{ color: "#fff", textAlign: "center" }}>Hubungi Kami</h2>
          <p style={{ textAlign: "center", color: "#cbd4f7", marginBottom: "1.6rem" }}>Isi formulir cepat atau kirim email untuk memulai proyek.</p>
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <input
              type="text"
              name="nama"
              placeholder="Nama Anda"
              required
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Anda"
              required
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="pesan"
              placeholder="Isi Pesan (maksimal 500 karakter)"
              required
              maxLength={500}
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Kirim Pesan
            </button>
          </form>
          <p style={{ textAlign: "center", color: "#94aafc", marginTop: "1rem" }}>{feedback}</p>
        </section>
      </div>
    </div>
  );
}