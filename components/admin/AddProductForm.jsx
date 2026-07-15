"use client";

import { useActionState, useEffect, useRef } from "react";
import { createProductAction } from "@/app/admin/actions";

const initialState = {};

function Field({ label, name, required, placeholder }) {
  return (
    <div>
      <label className="font-body text-sm font-semibold text-on-surface" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-1 h-12 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
      />
    </div>
  );
}

export default function AddProductForm({ categories }) {
  const [state, formAction, pending] = useActionState(createProductAction, initialState);
  const formRef = useRef(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="grid gap-4 rounded-card border border-black/5 bg-surface-lowest p-6 shadow-card sm:grid-cols-2"
    >
      <h2 className="font-display col-span-full text-lg font-bold text-on-surface">Adicionar produto</h2>

      <Field label="Nome" name="name" required />
      <Field label="Preço (ex: R$ 24,90)" name="price" required />

      <div>
        <label className="font-body text-sm font-semibold text-on-surface" htmlFor="category">
          Categoria
        </label>
        <select
          id="category"
          name="category"
          className="mt-1 h-12 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface"
        >
          <option value="">Selecione</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <Field label="Imagem (URL)" name="imageUrl" placeholder="https://..." />

      <div className="sm:col-span-2">
        <label className="font-body text-sm font-semibold text-on-surface" htmlFor="description">
          Descrição
        </label>
        <textarea
          id="description"
          name="description"
          rows={2}
          className="mt-1 w-full rounded-input border border-outline-variant bg-background px-3 py-2 font-body text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="font-body text-sm font-semibold text-on-surface" htmlFor="imageFile">
          Ou enviar imagem do computador
        </label>
        <input
          id="imageFile"
          name="imageFile"
          type="file"
          accept="image/*"
          className="mt-1 block w-full font-body text-sm text-on-surface-variant"
        />
      </div>

      {state?.error && (
        <p role="alert" className="font-body text-sm font-semibold text-secondary sm:col-span-2">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="font-body text-sm font-semibold text-tertiary sm:col-span-2">Produto adicionado!</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded-btn bg-brand-orange font-body font-bold text-white transition-opacity disabled:opacity-60 sm:col-span-2"
      >
        {pending ? "Salvando..." : "Adicionar produto"}
      </button>
    </form>
  );
}
