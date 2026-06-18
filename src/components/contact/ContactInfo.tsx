import { Icon } from "@/components/ui/Icon";

const contactItems = [
  {
    icon: "mail",
    title: "ایمیل",
    value: "info@academy.ir",
    href: "mailto:info@academy.ir",
  },
  {
    icon: "call",
    title: "تلفن",
    value: "۰۲۱-۱۲۳۴۵۶۷۸",
    href: "tel:+982112345678",
  },
  {
    icon: "location_on",
    title: "آدرس",
    value: "تهران، سعادت‌آباد، خیابان سرو",
  },
] as const;

const socialLinks = [
  { icon: "public", label: "وب‌سایت", href: "#" },
  { icon: "share", label: "اشتراک‌گذاری", href: "#" },
] as const;

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 rtl-shadow">
        <h2 className="text-xl font-bold text-on-surface mb-5">راه‌های ارتباطی</h2>
        <div className="space-y-4">
          {contactItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-fixed text-primary shrink-0">
                <Icon name={item.icon} size={20} />
              </span>
              <div>
                <p className="text-sm font-medium text-on-surface mb-1">{item.title}</p>
                {"href" in item && item.href ? (
                  <a
                    href={item.href}
                    className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary-fixed/30 border-s-4 border-primary rounded-xl p-6">
        <div className="flex items-center gap-3 mb-3">
          <Icon name="schedule" className="text-primary" />
          <h3 className="text-base font-bold text-on-surface">ساعات پاسخگویی</h3>
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          شنبه تا چهارشنبه: ۹ تا ۱۸
          <br />
          پنج‌شنبه: ۹ تا ۱۳
        </p>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 rtl-shadow">
        <h3 className="text-base font-bold text-on-surface mb-4">شبکه‌های اجتماعی</h3>
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all"
              aria-label={link.label}
            >
              <Icon name={link.icon} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
