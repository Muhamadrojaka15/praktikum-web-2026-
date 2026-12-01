import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-stone-900/10 bg-white p-8 text-center sm:p-10">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-stone-900">
          Praktikum Web
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-stone-500">
          Latihan autentikasi dengan Next.js, Prisma, dan MySQL.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/register"
            className="rounded-lg bg-teal-900 px-5 py-2.5 text-sm font-semibold text-teal-50 transition hover:bg-teal-800"
          >
            Daftar
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-stone-900/15 px-5 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            Masuk
          </Link>
          <Link
            href="/dashboard/profile"
            className="rounded-lg border border-stone-900/15 px-5 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            Profil
          </Link>
        </div>
      </div>
    </main>
  );
}
