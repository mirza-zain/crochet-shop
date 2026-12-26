"use server";

import { cookies } from "next/headers";
import { getUserByEmail } from "@/lib/db";
import { verifyPassword } from "@/lib/auth";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { ok: false, message: "Enter a valid email address." };
  }
  if (password.length < 8) {
    return { ok: false, message: "Password must be at least 8 characters." };
  }

  let user;
  try {
    user = await getUserByEmail(email);
  } catch (error) {
    console.error("Login database error:", error);
    return {
      ok: false,
      message: "Could not reach the database. Please try again in a moment.",
    };
  }

  if (!user || user.role !== "admin" || !user.password_hash) {
    return { ok: false, message: "Invalid email or password." };
  }

  if (!verifyPassword(password, user.password_hash)) {
    return { ok: false, message: "Invalid email or password." };
  }

  const cookieStore = await cookies();
  cookieStore.set("breezeweave-user", user.id, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return { ok: true };
}

export type LoginState = {
  status: "idle" | "success" | "error";
  message: string;
};