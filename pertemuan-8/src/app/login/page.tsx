import Link from "next/link";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-stone-900/10 bg-white p-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition hover:text-teal-900"
        >
          <span aria-hidden="true">←</span> Kembali ke beranda
        </Link>

        <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-stone-900">
          Masuk
        </h1>

        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
