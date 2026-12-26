import Link from "next/link";

const maths = [
  "Class 10 Mathematics",
  "Class 11 & 12 Mathematics",
  "Undergraduate Mathematics",
  "Competitive Examination Mathematics",
];

const quant = [
  "Financial Mathematics",
  "Probability & Statistics",
  "Quantitative Modelling",
  "Algorithmic Trading",
  "Python for Quant Finance",
  "Advanced Quant Finance",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-950">MathEdge Academy</Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-lg px-4 py-2 font-semibold text-blue-900 hover:bg-blue-50">Student Login</Link>
            <Link href="/register" className="rounded-lg bg-blue-900 px-5 py-2.5 font-semibold text-white hover:bg-blue-800">Register</Link>
          </div>
        </nav>
      </header>

      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 font-semibold uppercase tracking-[0.2em] text-blue-200">Personalised online learning</p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">Build confidence in Mathematics. Develop an edge in Quantitative Finance.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-blue-100">One-to-one live online classes for school students, university learners, competitive exam candidates and working professionals.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/register" className="rounded-lg bg-white px-6 py-3 font-bold text-blue-950 hover:bg-blue-50">Start Learning</Link>
            <a href="#programmes" className="rounded-lg border border-blue-200 px-6 py-3 font-bold text-white hover:bg-white/10">Explore Programmes</a>
          </div>
        </div>
      </section>

      <section id="programmes" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="font-semibold uppercase tracking-widest text-blue-700">Our programmes</p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950 md:text-4xl">Learning designed around your goals</h2>
          <p className="mt-4 text-slate-600">Individual attention, structured lessons and a clear learning path.</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-bold text-blue-950">Mathematics</h3>
            <ul className="mt-6 space-y-3 text-slate-700">{maths.map((item) => <li key={item} className="flex gap-3"><span className="font-bold text-blue-700">✓</span>{item}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-bold text-blue-950">Quantitative Finance</h3>
            <ul className="mt-6 space-y-3 text-slate-700">{quant.map((item) => <li key={item} className="flex gap-3"><span className="font-bold text-blue-700">✓</span>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="tutor" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[220px_1fr] md:items-center">
          <div className="flex h-52 w-52 items-center justify-center rounded-2xl bg-blue-100 text-5xl font-bold text-blue-900">RM</div>
          <div>
            <p className="font-semibold uppercase tracking-widest text-blue-700">Meet your tutor</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">Ramchandra S Murthy</h2>
            <p className="mt-4 text-lg font-semibold text-slate-700">35 years of teaching experience</p>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">M.Sc. Mathematics (Mumbai), M.Sc. Mathematics (MKU), M.Phil. Mathematics, B.Ed., M.Ed. and MBA. Teaching focused on strong foundations, clear explanations and practical understanding.</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-blue-950">Ready to take the next step?</h2>
        <p className="mt-3 text-slate-600">Create your student account to get started.</p>
        <Link href="/register" className="mt-7 inline-flex rounded-lg bg-blue-900 px-7 py-3 font-bold text-white hover:bg-blue-800">Create Student Account</Link>
      </section>

      <footer className="bg-blue-950 px-6 py-8 text-center text-sm text-blue-100">© {new Date().getFullYear()} MathEdge Academy. All rights reserved.</footer>
    </main>
  );
}
