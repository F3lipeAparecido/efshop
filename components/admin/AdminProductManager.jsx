"use client";

import AddProductForm from "@/components/admin/AddProductForm";
import ProductRow from "@/components/admin/ProductRow";

export default function AdminProductManager({ products, categories }) {
  return (
    <div className="flex flex-col gap-8">
      <AddProductForm categories={categories} />

      <div>
        <h2 className="font-display mb-4 text-lg font-bold text-on-surface">
          Produtos cadastrados ({products.length})
        </h2>
        <div className="flex flex-col gap-3">
          {products.map((product) => (
            <ProductRow key={product.id} product={product} categories={categories} />
          ))}
          {products.length === 0 && (
            <p className="font-body text-on-surface-variant/70">Nenhum produto cadastrado.</p>
          )}
        </div>
      </div>
    </div>
  );
}
