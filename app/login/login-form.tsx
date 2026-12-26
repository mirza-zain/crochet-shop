"use client";

import React from "react";
import { login } from "./actions";

export function LoginForm() {
  const [state, setState] = React.useState<{ ok: boolean; message?: string }>({
    ok: false,
  });
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const result = await login(new FormData(event.currentTarget));
      if (result.ok) {
        // Hard navigation ensures the browser sends the newly set cookie and
        // bypasses any prefetched unauthenticated redirect from /admin.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/admin");
        return;
      }
      setState({ ok: false, message: result.message });
    } catch {
      setState({
        ok: false,
        message: "Something went wrong while logging in. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {state.ok === false && state.message && (
        <p className="mt-2 text-sm text-terracotta" role="alert">
          {state.message}
        </p>
      )}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-espresso"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            defaultValue="admin@breezeweave.com"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-espresso"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Logging in…" : "Login"}
        </button>
      </form>
    </>
  );
}
