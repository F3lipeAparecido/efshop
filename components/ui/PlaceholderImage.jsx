const TONE_STYLES = {
  brand: "brand-gradient text-white",
  soft: "bg-gradient-to-br from-surface-high to-surface-low text-primary",
  dark: "bg-gradient-to-br from-[#3a2418] to-[#1c110a] text-white",
};

// Placeholder visual elegante (sem depender de imagens externas) até o cliente enviar os assets reais.
export default function PlaceholderImage({
  label,
  icon = "image",
  tone = "soft",
  className = "",
}) {
  return (
    <div
      role="img"
      aria-label={label || "Imagem em breve"}
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden ${TONE_STYLES[tone]} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.3),transparent_60%)]" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-white/10" />
      <span
        className="material-symbols-outlined relative opacity-90"
        style={{ fontSize: "2.75rem" }}
      >
        {icon}
      </span>
      {label && (
        <span className="font-display relative px-4 text-center text-sm font-semibold tracking-wide opacity-90">
          {label}
        </span>
      )}
    </div>
  );
}
