import { Suspense } from "react";
import ProfileContent from "./profile-content";

export default function ProfilePage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <p className="text-sm text-stone-500">Menyiapkan data akun...</p>
        }
      >
        <ProfileContent />
      </Suspense>
    </main>
  );
}
