"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import type { Course } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

type CoursePurchaseSidebarProps = {
  course: Course;
};

export function CoursePurchaseSidebar({ course }: CoursePurchaseSidebarProps) {
  const { isLoggedIn, isReady, isEnrolled, getContinueLearningHref } = useAuth();
  const { addToCart, isInCart, isReady: isCartReady } = useCart();
  const enrolled = isReady && isLoggedIn && isEnrolled(course.slug);
  const inCart = isCartReady && isInCart(course.slug);

  function handleAddToCart() {
    addToCart(course);
  }

  return (
    <div className="relative bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] space-y-5">
      {!enrolled && course.discount > 0 && (
        <span className="absolute top-4 end-4 bg-error text-on-error px-3 py-1 rounded-md text-xs font-bold">
          {course.discount.toLocaleString("fa-IR")}٪ تخفیف
        </span>
      )}

      {!enrolled ? (
        <>
          <div className="pt-2">
            <p className="text-on-surface-variant line-through text-sm mb-1">
              {formatPrice(course.listPrice)}
            </p>
            <p className="text-3xl md:text-4xl font-bold text-primary">
              {formatPrice(course.price)}
            </p>
          </div>

          <div className="space-y-3">
            {inCart ? (
              <Link
                href="/cart"
                className="w-full flex items-center justify-center gap-2 bg-secondary-container text-on-secondary-container py-4 rounded-xl font-bold hover:opacity-90 transition-colors"
              >
                <Icon name="check_circle" filled />
                در سبد خرید — مشاهده
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-4 rounded-xl font-bold hover:bg-primary-container transition-colors shadow-lg shadow-primary/20"
              >
                <Icon name="shopping_cart" />
                افزودن به سبد خرید
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-3 p-4 bg-secondary-container/50 border border-secondary-container rounded-xl">
            <Icon
              name="check_circle"
              className="text-primary shrink-0"
              filled
              size={24}
            />
            <p className="text-sm text-on-surface font-medium">
              شما در این دوره ثبت‌نام کرده‌اید
            </p>
          </div>
          {course.progress !== undefined && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-on-surface-variant">پیشرفت دوره</span>
                <span className="font-bold text-primary">
                  {course.progress.toLocaleString("fa-IR")}٪
                </span>
              </div>
              <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          )}
          <Link
            href={getContinueLearningHref(course.slug)}
            className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-4 rounded-xl font-bold hover:bg-primary-container transition-colors shadow-lg shadow-primary/20"
          >
            <Icon name="play_circle" />
            ادامه یادگیری
          </Link>
        </div>
      )}

      <div className="border-t border-outline-variant pt-5">
        <p className="text-sm font-bold text-on-surface mb-4">این دوره شامل:</p>
        <ul className="space-y-3.5 text-sm text-on-surface-variant">
          {[
            {
              icon: "schedule",
              text: `${course.duration} محتوای ویدیویی`,
            },
            { icon: "all_inclusive", text: "دسترسی مادام‌العمر" },
            {
              icon: "workspace_premium",
              text: "گواهی معتبر پایان دوره",
            },
            {
              icon: "terminal",
              text: `${course.projects.toLocaleString("fa-IR")} پروژه عملی در محیط Colab`,
            },
          ].map((item) => (
            <li key={item.text} className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center shrink-0">
                <Icon name={item.icon} className="text-primary" size={18} />
              </span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center gap-8 pt-4 border-t border-outline-variant text-sm">
        <button
          type="button"
          className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"
        >
          <Icon name="share" size={18} />
          اشتراک‌گذاری
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"
        >
          <Icon name="bookmark" size={18} />
          ذخیره در لیست
        </button>
      </div>
    </div>
  );
}
