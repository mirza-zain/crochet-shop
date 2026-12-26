"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  }

  if (subscribed) {
    return (
      <div className="flex items-center gap-2.5 rounded-full border border-sage/40 bg-sage/15 px-5 py-3.5 text-sm text-espresso">
        <CheckIcon className="h-4 w-4 text-sage shrink-0" />
        <span>Welcome to breezeweave! Watch your inbox for new batches.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="your@email.com"
          className="flex-1 rounded-full border border-cream/25 bg-cream/10 px-5 py-3.5 text-sm text-cream placeholder:text-cream/50 focus:border-[#F2C79C] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2C79C] px-6 py-3.5 text-sm font-semibold text-espresso hover:bg-[#F7D8B6] transition-colors"
        >
          Join the list <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-[#F2B2A0]">{error}</p>}
    </form>
  );
}
