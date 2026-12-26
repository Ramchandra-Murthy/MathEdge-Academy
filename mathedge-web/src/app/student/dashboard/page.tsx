"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Student = {
  email?: string;
  name?: string;
};

export default function StudentDashboardPage() {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStudent() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setStudent({
        email: data.user.email ?? "",
        name:
          typeof data.user.user_metadata?.full_name === "string"
            ? data.user.user_metadata.full_name
            : "Student",
      });
      setLoading(false);
    }

    loadStudent();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    setError("");
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError("Unable to log out. Please try again.");
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading your student dashboard...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold text-blue-950">
            MathEdge Academy
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/student/profile"
              className="rounded-lg border border-blue-900 px-4 py-2 font-semibold text-blue-900 hover:bg-blue-50"
            >
              My Profile
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          Student Portal
        </p>
        <h1 className="mt-2 text-3xl font-bold text-blue-950">
          Welcome, {student?.name ?? "Student"}!
        </h1>
        <p className="mt-2 text-slate-600">
          You are signed in to MathEdge Academy.
        </p>

        {student?.email && (
          <p className="mt-1 text-sm text-slate-500">{student.email}</p>
        )}

        {error && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Link
            href="/student/profile"
            className="rounded-2xl border border-blue-200 bg-blue-50 p-6 shadow-sm transition hover:border-blue-400"
          >
            <h2 className="text-xl font-bold text-blue-950">My Profile</h2>
            <p className="mt-2 text-slate-600">
              View and update your name and academic details.
            </p>
            <p className="mt-4 text-sm font-semibold text-blue-800">
              Manage profile →
            </p>
          </Link>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-950">My Learning</h2>
            <p className="mt-2 text-slate-600">
              Your enrolled programmes and learning progress will appear here.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              No programmes have been added yet.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-950">My Classes</h2>
            <p className="mt-2 text-slate-600">
              Your one-to-one class bookings and schedules will appear here.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              No classes are scheduled yet.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-950">Learning Resources</h2>
            <p className="mt-2 text-slate-600">
              Notes, assignments and study materials will be available here.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Resources will appear here when published.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-950">Messages</h2>
            <p className="mt-2 text-slate-600">
              Messages and updates from MathEdge Academy will appear here.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              There are no messages yet.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
