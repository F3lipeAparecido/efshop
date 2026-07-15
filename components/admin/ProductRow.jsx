"use client";

import { useActionState, useEffect, useState } from "react";
import { updateProductAction, deleteProductAction } from "@/app/admin/actions";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

export default function ProductRow({ product, categories }) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, pending] = useActionState(updateProductAction, {});

  useEffect(() => {
    if (state?.success) setEditing(false);
  }, [state]);

  const isUploadedImage = product.image?.startsWith("/uploads");

  return (
    <div className="rounded-card border border-black/5 bg-surface-lowest p-4 shadow-card">
      <div className="flex items-center gap-4">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-16 w-16 shrink-0 rounded-input object-cover"
          />
        ) : (
          <PlaceholderImage icon="shopping_bag" tone="soft" className="h-16 w-16 shrink-0 rounded-input" />
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate font-display font-bold text-on-surface">{product.name}</p>
          <p className="font-body text-sm text-on-surface-variant/70">
            {product.category || "Sem categoria"} · {product.price}
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="rounded-btn border-2 border-primary px-3 py-2 font-body text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {editing ? "Cancelar" : "Editar"}
          </button>
          <form
            action={deleteProductAction.bind(null, product.id)}
            onSubmit={(e) => {
              if (!window.confirm(`Remover "${product.name}"? Essa ação não pode ser desfeita.`)) {
                e.preventDefault();
              }
            }}
          >
            <button
              type="submit"
              className="rounded-btn border-2 border-secondary px-3 py-2 font-body text-sm font-bold text-secondary transition-colors hover:bg-secondary hover:text-white"
            >
              Remover
            </button>
          </form>
        </div>
      </div>

      {editing && (
        <form action={formAction} className="mt-4 grid gap-3 border-t border-outline-variant/60 pt-4 sm:grid-cols-2">
          <input type="hidden" name="id" value={product.id} />

          <div>
            <label className="font-body text-sm font-semibold text-on-surface">Nome</label>
            <input
              name="name"
              defaultValue={product.name}
              required
              className="mt-1 h-11 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface"
            />
          </div>
          <div>
            <label className="font-body text-sm font-semibold text-on-surface">Preço</label>
            <input
              name="price"
              defaultValue={product.price}
              required
              className="mt-1 h-11 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface"
            />
          </div>
          <div>
            <label className="font-body text-sm font-semibold text-on-surface">Categoria</label>
            <select
              name="category"
              defaultValue={product.category || ""}
              className="mt-1 h-11 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface"
            >
              <option value="">Selecione</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-body text-sm font-semibold text-on-surface">Imagem (URL)</label>
            <input
              name="imageUrl"
              defaultValue={!isUploadedImage ? product.image || "" : ""}
              placeholder="https://..."
              className="mt-1 h-11 w-full rounded-input border border-outline-variant bg-background px-3 font-body text-on-surface"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="font-body text-sm font-semibold text-on-surface">Descrição</label>
            <textarea
              name="description"
              defaultValue={product.description || ""}
              rows={2}
              className="mt-1 w-full rounded-input border border-outline-variant bg-background px-3 py-2 font-body text-on-surface"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="font-body text-sm font-semibold text-on-surface">Ou enviar nova imagem</label>
            <input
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

          <button
            type="submit"
            disabled={pending}
            className="h-11 rounded-btn bg-brand-orange font-body font-bold text-white transition-opacity disabled:opacity-60 sm:col-span-2"
          >
            {pending ? "Salvando..." : "Salvar alterações"}
          </button>
        </form>
      )}
    </div>
  );
}
