import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "ESTET FLORA — Премиальные цветы и букеты с доставкой в Москве 24/7",
  description:
    "Авторские букеты, флористические композиции и цветы в коробках премиум-класса. Доставка по Москве и Московской области 24/7. Свежие цветы, уникальный дизайн.",
};

export default function HomePage() {
  return <HomeClient />;
}
