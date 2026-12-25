import { useState } from 'react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  totalCartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { href: '#hero', label: 'الرئيسية' },
  { href: '#featured', label: 'الأطباق المميزة' },
  { href: '#menu', label: 'القائمة' },
  { href: '#about', label: 'قصتنا' },
  { href: '#gallery', label: 'المعرض' },
  { href: '#contact', label: 'تواصل معنا' },
];

export function Navbar({ totalCartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <a href="#hero" className="brand-mark" aria-label={RESTAURANT_INFO.nameAr}>
          <span className="brand-seal" aria-hidden="true">
            ش
          </span>
          <span className="brand-text">
            <span className="brand-name">{RESTAURANT_INFO.nameAr}</span>
            <span className="brand-sub">{RESTAURANT_INFO.districtAr}</span>
          </span>
        </a>

        <nav aria-label="التنقل الرئيسي">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={RESTAURANT_INFO.phoneTel}
            className="btn btn-secondary btn-sm nav-call-btn"
          >
            <Phone size={15} aria-hidden="true" />
            <span className="ltr-phone">{RESTAURANT_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="btn btn-primary btn-sm cart-trigger"
            aria-label={`فتح قائمة الطلب، عدد الأصناف ${totalCartCount}`}
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span>قائمة الطلب</span>
            {totalCartCount > 0 && <span className="cart-badge">{totalCartCount}</span>}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav-panel">
          <div className="container">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={RESTAURANT_INFO.phoneTel}
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              <Phone size={16} aria-hidden="true" />
              <span>اتصال مباشر:</span>
              <span className="ltr-phone">{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
