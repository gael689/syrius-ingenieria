import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Ingresar" };

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-[26rem] rounded-lg border border-border bg-surface p-8 shadow-md md:p-10">
        <h1 className="text-[2rem] font-bold text-text">Panel Syrius</h1>
        <p className="mt-2 text-base text-text-muted">
          Ingresá con el usuario y la contraseña que te dieron para administrar el sitio.
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
