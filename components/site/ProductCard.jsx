import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { WHATSAPP_MESSAGES, buildWhatsAppLink } from "@/lib/whatsapp";

export default function ProductCard({ product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-black/5 bg-surface-lowest shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={400}
          height={400}
          className="aspect-square w-full object-cover"
        />
      ) : (
        <PlaceholderImage label={product.name} icon="shopping_bag" tone="soft" className="aspect-square w-full" />
      )}
      <div className="flex flex-1 flex-col p-5">
        {product.category && (
          <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary">
            {product.category}
          </span>
        )}
        <h3 className="font-display mt-3 text-lg font-bold text-on-surface">{product.name}</h3>
        {product.description && (
          <p className="mt-1 line-clamp-2 font-body text-sm text-on-surface-variant/80">{product.description}</p>
        )}
        <p className="font-display mt-3 text-xl font-extrabold text-primary">{product.price}</p>
        <a
          href={buildWhatsAppLink(WHATSAPP_MESSAGES.product(product.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-brand-orange px-4 font-body text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
        >
          Solicitar orçamento
        </a>
      </div>
    </article>
  );
}
