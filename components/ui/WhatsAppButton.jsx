import { buildWhatsAppLink } from "@/lib/whatsapp";

const VARIANTS = {
  primary:
    "bg-brand-orange text-white hover:bg-gradient-to-br hover:from-brand-orange hover:to-brand-pink hover:-translate-y-0.5 hover:shadow-card-hover",
  outline:
    "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white",
  white: "bg-white text-primary hover:-translate-y-0.5 hover:shadow-card-hover",
};

export default function WhatsAppButton({
  message,
  children,
  variant = "primary",
  className = "",
  showIcon = true,
}) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-14 items-center justify-center gap-2 rounded-btn px-6 font-body text-base font-bold transition-all duration-300 ${VARIANTS[variant]} ${className}`}
    >
      {children}
      {showIcon && <span className="material-symbols-outlined !text-xl">arrow_forward</span>}
    </a>
  );
}
