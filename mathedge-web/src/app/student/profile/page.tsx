"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const academicLevels = [
  "Class 10",
  "Class 11",
  "Class 12",
  "Undergraduate",
  "Postgraduate",
  "Competitive examination",
  "Working professional",
  "Other",
];

export default function StudentProfilePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [academicLevel, setAcademicLevel] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setEmail(data.user.email ?? "");
      setName(
        typeof data.user.user_metadata?.full_name === "string"
          ? data.user.user_metadata.full_name
          : ""
      );
      setAcademicLevel(
        typeof data.user.user_metadata?.academic_level === "string"
          ? data.user.user_metadata.academic_level
          : ""
      );
      setLoading(false);
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: name.trim(),
          academic_level: academicLevel,
        },
      });

      if (error) throw error;

      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-lg">
        <Link
          href="/student/dashboard"
          className="text-sm font-semibold text-blue-700"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-blue-950">
          My Student Profile
        </h1>
        <p className="mt-2 text-slate-600">
          Keep your name and academic level up to date.
        </p>

        <form onSubmit={handleSave} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              Registered Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-100 px-4 py-3 text-slate-600"
            />
            <p className="mt-1 text-xs text-slate-500">
              Your registered email cannot be changed here.
            </p>
          </div>

          <div>
            <label htmlFor="name" className="mb-2 block font-medium">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="academicLevel" className="mb-2 block font-medium">
              Academic Level
            </label>
            <select
              id="academicLevel"
              value={academicLevel}
              onChange={(e) => setAcademicLevel(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
            >
              <option value="">Select your academic level</option>
              {academicLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-blue-900 px-5 py-4 font-bold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </main>
  );
}
