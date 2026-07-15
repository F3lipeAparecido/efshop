import { getProducts } from "@/lib/store";
import ProductCard from "@/components/site/ProductCard";

export default async function FeaturedProducts() {
  const products = await getProducts();

  return (
    <section id="produtos" className="bg-surface py-16 lg:py-24">
      <div className="container-efshop">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-on-surface lg:text-[40px] lg:leading-[48px]">
              Produtos em destaque
            </h2>
            <p className="mt-3 font-body text-base text-on-surface-variant/80">
              Seleção com os itens mais procurados da semana.
            </p>
          </div>
          <a href="#categorias" className="font-body text-sm font-bold text-primary hover:underline">
            Ver catálogo completo →
          </a>
        </div>

        {products.length === 0 ? (
          <p className="font-body text-on-surface-variant/70">Nenhum produto cadastrado ainda.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
