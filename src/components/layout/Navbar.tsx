"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";

type NavbarProps = {
  onMenuClick?: () => void;
  activeLink?: string;
};

const navLinks = [
  { href: "/courses", label: "دوره‌ها" },
  { href: "/teachers", label: "اساتید" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export function Navbar({ onMenuClick, activeLink }: NavbarProps) {
  const { isLoggedIn, isReady } = useAuth();
  const { cartItems, isReady: isCartReady } = useCart();
  const cartCount = isCartReady ? cartItems.length : 0;

  return (
    <nav className="bg-surface sticky top-0 z-50 shadow-sm border-b border-outline-variant">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto h-20">
        <div className="flex items-center gap-4">
          {onMenuClick && (
            <button
              type="button"
              className="p-2 text-on-surface hover:text-primary transition-colors flex items-center justify-center"
              onClick={onMenuClick}
              aria-label="باز کردن منو"
            >
              <Icon name="menu" size={28} />
            </button>
          )}
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary">آکادمی آنلاین</h1>
          </Link>
          <div className="hidden md:flex items-center gap-6 ms-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  activeLink === link.label
                    ? "text-sm font-medium text-primary border-b-2 border-primary pb-1"
                    : "text-sm font-medium text-secondary hover:text-primary transition-colors duration-200"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isReady && !isLoggedIn && (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login?mode=signup"
                className="flex items-center gap-1 bg-primary text-on-primary px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary-container transition-all active:scale-95"
              >
                <Icon name="person_add" size={20} />
                ثبت‌نام
              </Link>
              <Link
                href="/login"
                className="flex items-center gap-1 border border-outline text-primary px-6 py-2 rounded-lg text-sm font-medium hover:bg-surface-container-low transition-all active:scale-95"
              >
                <Icon name="login" size={20} />
                ورود
              </Link>
            </div>
          )}
          {isReady && isLoggedIn && (
            <Link
              href="/dashboard"
              className="hidden sm:flex items-center gap-1.5 border border-outline text-primary px-5 py-2 rounded-lg text-sm font-medium hover:bg-surface-container-low transition-all active:scale-95"
            >
              <Icon name="account_circle" size={20} />
              پنل کاربری
            </Link>
          )}
          {isReady && (
            <div className="hidden sm:block h-8 w-px bg-outline-variant mx-2" />
          )}
          <Link
            href="/cart"
            className="relative p-2 text-secondary hover:text-primary transition-colors"
            aria-label="سبد خرید"
          >
            <Icon name="shopping_cart" />
            {cartCount > 0 && (
              <span className="absolute top-0 start-0 bg-error text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
