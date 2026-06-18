"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AvatarImage } from "@/components/ui/AvatarImage";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/contexts/CartContext";
import { user } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

export function CheckoutView() {
  const router = useRouter();
  const { cartItems, cartTotal, isReady } = useCart();

  useEffect(() => {
    if (isReady && cartItems.length === 0) {
      router.replace("/cart");
    }
  }, [cartItems.length, isReady, router]);

  if (!isReady || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-surface-container-low flex items-center justify-center">
        <p className="text-on-surface-variant">در حال بارگذاری...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-container-low">
      <header className="bg-surface-container-lowest border-b border-outline-variant px-margin-mobile md:px-margin-desktop py-4">
        <div className="max-w-container-max mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-primary">پیش‌فاکتور خرید</h1>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="راهنما">
              <Icon name="help" className="text-secondary" />
            </button>
            <Icon name="lock" className="text-secondary" />
            <AvatarImage src={user.avatar} alt={user.name} size={40} />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-8 rtl-shadow">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-primary-fixed text-primary px-4 py-1 rounded-full text-xs font-bold">
              <span className="w-2 h-2 bg-primary rounded-full" />
              پرداخت امن
            </span>
          </div>

          <h2 className="text-2xl font-bold text-on-surface mb-8 text-right">
            جزئیات سفارش
          </h2>

          <div className="space-y-6 mb-8">
            {cartItems.map((item) => (
              <div
                key={item.courseSlug}
                className="flex justify-between items-start gap-4 pb-6 border-b border-outline-variant last:border-0 last:pb-0"
              >
                <div className="text-right">
                  <h3 className="text-lg font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    {item.subtitle}
                  </p>
                </div>
                <p className="text-lg font-bold text-on-surface shrink-0">
                  {formatPrice(item.price)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-dashed border-outline-variant pt-6 flex justify-between items-center mb-8">
            <span className="text-lg font-bold text-on-surface">مبلغ کل:</span>
            <span className="text-3xl font-bold text-primary">
              {formatPrice(cartTotal)}
            </span>
          </div>

          <div className="bg-secondary-container/30 border-s-4 border-primary p-4 rounded-lg mb-8">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              لطفاً اطلاعات فاکتور را بررسی کرده و برای انتقال به درگاه بانکی
              تایید کنید. تمامی تراکنش‌ها رمزنگاری شده و تحت بستر شاپرک انجام
              می‌شود.
            </p>
          </div>

          <button
            type="button"
            className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
          >
            تایید و پرداخت
            <Icon name="arrow_back" />
          </button>
        </div>

        <Link
          href="/cart"
          className="flex items-center justify-center gap-2 mt-8 text-primary font-medium hover:underline"
        >
          <Icon name="shopping_cart" size={20} />
          بازگشت به سبد خرید
        </Link>

        <div className="flex justify-center gap-6 mt-12 text-sm text-on-surface-variant">
          <Link href="#" className="hover:text-primary">
            شرایط سرویس
          </Link>
          <Link href="#" className="hover:text-primary">
            حریم خصوصی
          </Link>
          <Link href="/contact" className="hover:text-primary">
            تماس با پشتیبانی
          </Link>
        </div>

        <p className="text-center text-xs text-on-surface-variant mt-8">
          © ۱۴۰۵ آکادمی آنلاین — تمامی حقوق محفوظ است
        </p>
      </main>
    </div>
  );
}
