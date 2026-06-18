import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant mt-24">
      <div className="flex flex-col md:flex-row justify-between items-start w-full px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto gap-12">
        <div className="flex flex-col items-start gap-4 md:w-1/3">
          <h4 className="text-lg font-bold text-on-surface">آکادمی آنلاین</h4>
          <p className="text-base text-on-surface-variant text-justify leading-relaxed">
            ما معتقدیم آموزش باکیفیت باید برای همه در دسترس باشد. با تکیه بر
            تکنولوژی‌های روز دنیا و اساتید مجرب، فضایی امن و حرفه‌ای برای رشد
            مهارت‌های شما فراهم کرده‌ایم.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <button
              type="button"
              className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all"
              aria-label="وب‌سایت"
            >
              <Icon name="public" />
            </button>
            <button
              type="button"
              className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all"
              aria-label="اشتراک‌گذاری"
            >
              <Icon name="share" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4">
          <h5 className="text-sm font-bold text-on-surface">دسترسی سریع</h5>
          <nav className="flex flex-col gap-3">
            {["قوانین و مقررات", "سوالات متداول", "فرصت‌های شغلی", "وبلاگ"].map(
              (label) => (
                <Link
                  key={label}
                  href="#"
                  className="text-base text-on-surface-variant hover:text-primary underline transition-all"
                >
                  {label}
                </Link>
              ),
            )}
          </nav>
        </div>

            <div className="flex flex-col items-start gap-4">
          <h5 className="text-sm font-bold text-on-surface">تماس با ما</h5>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Icon name="mail" size={20} />
              <span className="text-base">info@academy.ir</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Icon name="call" size={20} />
              <span className="text-base">۰۲۱-۱۲۳۴۵۶۷۸</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Icon name="location_on" size={20} />
              <span className="text-base">تهران، سعادت‌آباد، خیابان سرو</span>
            </div>
            <Link
              href="/contact"
              className="text-sm text-primary font-medium hover:underline mt-1"
            >
              فرم تماس با ما
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-low border-t border-outline-variant py-6">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <p className="text-xs text-secondary">
            © ۱۴۰۵ تمامی حقوق برای آکادمی آنلاین محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
