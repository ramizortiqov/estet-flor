import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: {
    default: "ESTET FLORA — Премиальные цветы и букеты с доставкой в Москве",
    template: "%s | ESTET FLORA",
  },
  description:
    "Авторские букеты и флористические композиции премиум-класса. Доставка цветов по Москве и МО 24/7. Свежие цветы, уникальный дизайн, безупречный сервис.",
  keywords: [
    "цветы Москва",
    "букеты премиум",
    "доставка цветов Москва",
    "элитные цветы",
    "флористика Москва",
    "ESTET FLORA",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ESTET FLORA",
    title: "ESTET FLORA — Премиальные цветы и букеты с доставкой в Москве",
    description:
      "Авторские букеты и флористические композиции премиум-класса. Доставка цветов по Москве и МО 24/7.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://estetflora.ru"),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://images.pexels.com" />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
