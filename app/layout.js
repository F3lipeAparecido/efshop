import { Urbanist, Open_Sans } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "500", "600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://efshop.example.com"),
  title: "Efshop — Atacado e Varejo | Menor preço, maior qualidade",
  description:
    "Do atacado ao varejo, a Efshop entrega economia e qualidade para o seu negócio ou para a sua casa. Solicite seu orçamento pelo WhatsApp.",
  openGraph: {
    title: "Efshop — Atacado e Varejo",
    description: "Menor preço, maior qualidade. Solicite seu orçamento pelo WhatsApp.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${urbanist.variable} ${openSans.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn-uicons.flaticon.com/uicons-brands/css/uicons-brands.css"
        />
      </head>
      <body className="antialiased bg-background text-on-surface">{children}</body>
    </html>
  );
}
