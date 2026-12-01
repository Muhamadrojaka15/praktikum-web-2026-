import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { logoutAction } from "./actions";

export default async function ProfileContent() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  const data = [
    { label: "Nama Lengkap", value: user.name },
    { label: "NIM", value: user.nim || "Belum diisi" },
    { label: "Email", value: user.email },
    { label: "Hak Akses", value: user.role },
  ];

  return (
    <div className="w-full max-w-xl rounded-2xl border border-stone-900/10 bg-white p-8">
      <h1 className="text-3xl font-semibold leading-tight tracking-tight text-stone-900">
        Profil Mahasiswa
      </h1>
      <p className="mb-6 mt-1 text-sm text-stone-500">
        Data dari sesi aktif.
      </p>

      <dl className="divide-y divide-stone-900/8">
        {data.map((item) => (
          <div key={item.label} className="flex justify-between gap-4 py-3">
            <dt className="text-sm text-stone-500">{item.label}</dt>
            <dd className="text-right text-sm font-semibold text-stone-900">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <form action={logoutAction} className="mt-6 text-center">
        <button
          type="submit"
          className="rounded-lg border border-stone-900/15 px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-50"
        >
          Keluar
        </button>
      </form>
    </div>
  );
}
