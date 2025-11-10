"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="block text-sm mb-1">Name</label>
        <input
          className="w-full rounded-none border border-black/20 px-3 py-2 outline-none focus:border-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          type="email"
          className="w-full rounded-none border border-black/20 px-3 py-2 outline-none focus:border-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-1">Message</label>
        <textarea
          rows={6}
          className="w-full rounded-none border border-black/20 px-3 py-2 outline-none focus:border-black"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-black text-white px-6 py-2 text-xs tracking-[0.3em] uppercase disabled:opacity-40"
        >
          {status === "loading" ? "Sending..." : "Send"}
        </button>
        {status === "success" && (
          <span className="text-sm text-green-700">Message sent. Thank you!</span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-600">Something went wrong. Try again.</span>
        )}
      </div>
    </form>
  );
}
