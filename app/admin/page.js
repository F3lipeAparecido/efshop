import { getProducts, PRODUCT_CATEGORIES } from "@/lib/store";
import AdminProductManager from "@/components/admin/AdminProductManager";
import { logoutAction } from "@/app/admin/login/actions";

export const metadata = {
  title: "Área do funcionário — Efshop",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-outline-variant/60 bg-surface-lowest">
        <div className="container-efshop flex h-20 items-center justify-between">
          <div>
            <p className="font-display text-xl font-extrabold text-primary">Efshop</p>
            <p className="font-body text-xs text-on-surface-variant/70">Área do funcionário</p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="font-body text-sm font-semibold text-on-surface-variant hover:text-primary"
            >
              Sair
            </button>
          </form>
        </div>
      </header>

      <div className="container-efshop py-10">
        <AdminProductManager products={products} categories={PRODUCT_CATEGORIES} />
      </div>
    </main>
  );
}
