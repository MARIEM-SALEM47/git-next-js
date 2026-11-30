
"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    setSuccess(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  const inputStyle =
    "w-full rounded-xl border border-pink-100 bg-[#fffafd] px-4 py-3.5 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-pink-300 focus:bg-white focus:ring-4 focus:ring-pink-100";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-[#594653]";

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-[0_12px_40px_rgba(214,140,174,0.10)] sm:p-9">

      {/* Form Header */}
      <div className="mb-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-50 text-2xl">
          ♡
        </div>

        <h2 className="text-2xl font-bold text-[#594653]">
          Send us a message
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          We'd love to hear from you! Fill out the form
          below and let us know what's on your mind.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Name and Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div>
            <label htmlFor="name" className={labelStyle}>
              Full Name <span className="text-pink-400">*</span>
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSuccess(false);
              }}
              placeholder="Your name"
              required
              maxLength={80}
              className={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelStyle}>
              Email Address <span className="text-pink-400">*</span>
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSuccess(false);
              }}
              placeholder="you@example.com"
              required
              maxLength={254}
              className={inputStyle}
            />
          </div>

        </div>

        {/* Message */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="message" className={labelStyle}>
              Your Message <span className="text-pink-400">*</span>
            </label>

            <span className="text-xs text-gray-400">
              {message.length}/500
            </span>
          </div>

          <textarea
            id="message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setSuccess(false);
            }}
            placeholder="Tell us how we can help you..."
            rows={6}
            maxLength={500}
            required
            className={`${inputStyle} resize-none`}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-4 font-semibold text-white shadow-md shadow-pink-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-200 active:translate-y-0"
        >
          Send Message

          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="rounded-xl border border-pink-100 bg-pink-50 p-4 text-center text-sm font-medium text-pink-700"
          >
            ♡ Thank you! Your message has been received.
          </div>
        )}

      </form>

      {/* Footer Note */}
      <div className="mt-7 border-t border-pink-100 pt-5 text-center">
        <p className="text-xs text-gray-400">
          ♡ We appreciate you taking the time to contact us.
        </p>
      </div>

    </div>
  );
}
