import Link from "next/link";
import { MapPin, Clock, Phone, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold font-serif text-white">EF</span>
              </div>
              <div>
                <div className="text-base font-bold tracking-[0.12em] uppercase font-serif">ESTET FLORA</div>
                <div className="text-[9px] tracking-[0.25em] uppercase text-white/40">Flowers & Beauty</div>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Премиальные букеты и флористические композиции. Цветы, которые говорят вместо слов.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://t.me/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#229ED9] rounded-full flex items-center justify-center hover:bg-[#1a8fbe] transition-colors"
                aria-label="Telegram"
              >
                <Send size={15} />
              </a>
              <a
                href="https://vk.com/estetflora"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-xs font-bold"
                aria-label="ВКонтакте"
              >
                VK
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/40 mb-5">Каталог</h3>
            <ul className="space-y-3">
              {[
                { href: "/catalog/bouquets", label: "Букеты" },
                { href: "/catalog/mono", label: "Моно-букеты" },
                { href: "/catalog/compositions", label: "Композиции" },
                { href: "/catalog/boxes", label: "Цветы в коробках" },
                { href: "/catalog/plants", label: "Растения" },
                { href: "/catalog/subscription", label: "Подписка на цветы" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/40 mb-5">Информация</h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "О бутике" },
                { href: "/delivery", label: "Доставка и оплата" },
                { href: "/journal", label: "Журнал" },
                { href: "/faq", label: "FAQ" },
                { href: "/contacts", label: "Контакты" },
                { href: "/privacy", label: "Политика конфиденциальности" },
                { href: "/offer", label: "Публичная оферта" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/40 mb-5">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#7C2D3E] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">Москва и Московская область</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-[#7C2D3E] flex-shrink-0" />
                <span className="text-sm text-white/60">Ежедневно, 24/7</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#7C2D3E] flex-shrink-0" />
                <a href="tel:+74951234567" className="text-sm text-white/60 hover:text-white transition-colors">
                  +7 (495) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Send size={16} className="text-[#229ED9] flex-shrink-0" />
                <a
                  href="https://t.me/estetflora"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  @estetflora
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-xs text-white/30 leading-relaxed">
                ИП Иванова А.А.<br />
                ИНН 770000000000<br />
                ОГРНИП 321770000000000
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} ESTET FLORA. Все права защищены.
            </p>
            <p className="text-xs text-white/20">
              Цветы, которые говорят вместо слов 🤍
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
