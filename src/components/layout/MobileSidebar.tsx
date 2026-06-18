"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { user } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type MobileSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const router = useRouter();
  const { isLoggedIn, isReady, logout } = useAuth();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function handleLogout() {
    logout();
    onClose();
    router.push("/");
  }

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={onClose}
        aria-hidden={!isOpen}
      />

      <aside
        className={cn(
          "fixed top-0 start-0 h-full w-64 bg-surface-container-lowest z-[70] shadow-xl transition-transform duration-300 flex flex-col border-e border-outline-variant",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-outline-variant">
          <h2 className="text-2xl font-bold text-primary">منو</h2>
          <button
            type="button"
            className="p-2 text-secondary hover:text-primary transition-colors"
            onClick={onClose}
            aria-label="بستن منو"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto py-4">
          {isReady && isLoggedIn ? (
            <div className="px-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container overflow-hidden">
                  <Icon name="account_circle" size={32} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface">
                    {user.name}
                  </span>
                  <span className="text-xs text-secondary">{user.email}</span>
                </div>
              </div>
              <div className="h-px bg-outline-variant my-4" />
              <nav className="flex flex-col">
                {[
                  { href: "/dashboard", icon: "dashboard", label: "پیشخوان" },
                  {
                    href: "/dashboard/courses",
                    icon: "school",
                    label: "دوره‌های من",
                  },
                  { href: "/cart", icon: "shopping_cart", label: "سبد خرید" },
                  { href: "/teachers", icon: "group", label: "اساتید" },
                  { href: "/about", icon: "info", label: "درباره ما" },
                  { href: "/contact", icon: "contact_mail", label: "تماس با ما" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 py-3 px-2 rounded-lg hover:bg-surface-container-low hover:border-e-4 hover:border-primary transition-all text-on-surface"
                    onClick={onClose}
                  >
                    <Icon name={item.icon} size={20} />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                ))}
              </nav>
              <div className="h-px bg-outline-variant my-4" />
              <button
                type="button"
                className="w-full flex items-center gap-3 py-3 px-2 rounded-lg text-error hover:bg-error/5 transition-all"
                onClick={handleLogout}
              >
                <Icon name="logout" size={20} />
                <span className="text-sm">خروج</span>
              </button>
            </div>
          ) : (
            <div className="px-4">
              <nav className="flex flex-col">
                {[
                  { href: "/", icon: "home", label: "خانه" },
                  {
                    href: "/courses",
                    icon: "library_books",
                    label: "دوره‌های آموزشی",
                  },
                  { href: "/teachers", icon: "group", label: "اساتید" },
                  { href: "/about", icon: "info", label: "درباره ما" },
                  { href: "/contact", icon: "contact_mail", label: "تماس با ما" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 py-3 px-2 rounded-lg hover:bg-surface-container-low hover:border-e-4 hover:border-primary transition-all text-on-surface"
                    onClick={onClose}
                  >
                    <Icon name={item.icon} size={20} />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                ))}
              </nav>
              {isReady && !isLoggedIn && (
                <>
                  <div className="h-px bg-outline-variant my-4" />
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/login"
                      className="w-full py-3 px-4 rounded-xl border-2 border-primary text-primary font-bold text-sm hover:bg-surface-container-low transition-all text-center"
                      onClick={onClose}
                    >
                      ورود
                    </Link>
                    <Link
                      href="/login?mode=signup"
                      className="w-full py-3 px-4 rounded-xl bg-primary text-on-primary font-bold text-sm hover:bg-primary-container transition-all text-center"
                      onClick={onClose}
                    >
                      ثبت‌نام
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
