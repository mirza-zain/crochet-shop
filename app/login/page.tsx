import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin login",
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl font-semibold text-espresso">
        Admin login
      </h1>
      <p className="mt-2 text-sm text-cocoa">
        Use your admin credentials to access the admin panel.
      </p>
      <LoginForm />
    </div>
  );
}
