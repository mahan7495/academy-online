"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/utils";

export function CartView() {
  const { cartItems, cartTotal, isReady, removeFromCart } = useCart();

  if (!isReady) {
    return (
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <p className="text-center text-on-surface-variant">در حال بارگذاری...</p>
      </main>
    );
  }

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <h1 className="text-3xl font-bold text-on-surface mb-8 text-right">
        سبد خرید
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <Icon name="shopping_cart" className="text-6xl text-outline mb-4" />
          <p className="text-on-surface-variant text-lg mb-6">
            سبد خرید شما خالی است
          </p>
          <Link
            href="/courses"
            className="inline-block bg-primary text-on-primary px-8 py-3 rounded-xl font-bold"
          >
            مشاهده دوره‌ها
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.courseSlug}
                className="flex gap-4 p-4 bg-surface-container-lowest border border-outline-variant rounded-xl rtl-shadow"
              >
                <div className="relative w-32 h-20 rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="flex-1 text-right">
                  <h3 className="text-lg font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    {item.subtitle}
                  </p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <p className="text-lg font-bold text-primary">
                    {formatPrice(item.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.courseSlug)}
                    className="text-error hover:bg-error-container/20 p-2 rounded-lg transition-colors"
                    aria-label="حذف از سبد خرید"
                  >
                    <Icon name="delete" size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 rtl-shadow space-y-4">
              <h2 className="text-xl font-bold text-on-surface text-right">
                خلاصه سفارش
              </h2>
              <div className="flex justify-between text-on-surface-variant">
                <span>{cartItems.length.toLocaleString("fa-IR")} دوره</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="border-t border-dashed border-outline-variant pt-4 flex justify-between">
                <span className="font-bold text-on-surface">جمع کل</span>
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <Link
                href="/checkout"
                className="w-full block text-center bg-primary text-on-primary py-4 rounded-xl font-bold hover:bg-primary-container transition-colors"
              >
                ادامه پرداخت
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
