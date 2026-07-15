"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

const initialState = {};

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-card border border-black/5 bg-surface-lowest p-8 shadow-card">
        <p className="font-display text-2xl font-extrabold text-primary">Efshop</p>
        <h1 className="font-display mt-1 text-xl font-bold text-on-surface">Área do funcionário</h1>
        <p className="mt-2 font-body text-sm text-on-surface-variant/80">
          Entre com a senha para editar os produtos do site.
        </p>

        <form action={formAction} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="password" className="font-body text-sm font-semibold text-on-surface">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              className="mt-1 h-12 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
            />
          </div>

          {state?.error && (
            <p role="alert" className="font-body text-sm font-semibold text-secondary">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="h-12 rounded-btn bg-brand-orange font-body font-bold text-white transition-opacity disabled:opacity-60"
          >
            {pending ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </main>
  );
}
