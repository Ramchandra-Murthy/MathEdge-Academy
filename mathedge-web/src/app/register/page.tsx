"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: name.trim() },
          emailRedirectTo: siteUrl,
        },
      });
      if (error) throw error;
      setMessage("Registration received. Please check your email and confirm your account before logging in.");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <Link href="/" className="text-sm font-semibold text-blue-700">← MathEdge Academy</Link>
        <h1 className="mt-6 text-3xl font-bold text-blue-950">Create Student Account</h1>
        <p className="mt-2 text-slate-600">Register for one-to-one online learning.</p>
        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <div><label htmlFor="name" className="mb-2 block font-medium">Full Name</label><input id="name" type="text" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="Your full name" /></div>
          <div><label htmlFor="email" className="mb-2 block font-medium">Email Address</label><input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="you@example.com" /></div>
          <div><label htmlFor="password" className="mb-2 block font-medium">Password</label><input id="password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="At least 8 characters" /></div>
          <div><label htmlFor="confirmPassword" className="mb-2 block font-medium">Confirm Password</label><input id="confirmPassword" type="password" required minLength={8} autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="Enter password again" /></div>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-900 px-5 py-4 font-bold text-white hover:bg-blue-800 disabled:opacity-60">{loading ? "Creating account..." : "Register"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already registered? <Link href="/login" className="font-semibold text-blue-700">Login</Link></p>
      </div>
    </main>
  );
}
