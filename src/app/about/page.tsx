import Link from "next/link";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Icon } from "@/components/ui/Icon";

function AboutHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl md:rounded-3xl mb-8 min-h-[220px] md:min-h-[280px] border border-inverse-on-surface/10">
      <div className="absolute inset-0 bg-inverse-surface" />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(195,192,255,0.55) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      {/* Diagonal line pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 18px, rgba(195,192,255,0.35) 18px, rgba(195,192,255,0.35) 19px)",
        }}
        aria-hidden
      />

      {/* Glow accents */}
      <div
        className="absolute -top-20 -start-20 w-72 h-72 rounded-full bg-primary/35 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-24 -end-10 w-80 h-80 rounded-full bg-primary-container/25 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-primary/10 blur-[100px]"
        aria-hidden
      />

      {/* Top edge highlight */}
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-inverse-primary/40 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 px-6 py-10 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-inverse-on-surface/20 bg-inverse-on-surface/5 text-inverse-primary text-xs font-medium mb-5">
            <Icon name="auto_awesome" size={16} />
            داستان آکادمی آنلاین
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-inverse-on-surface mb-4 leading-tight">
            درباره ما
          </h1>
          <p className="text-base md:text-lg text-inverse-on-surface/75 leading-relaxed">
            جایی که یادگیری حرفه‌ای، پشتیبانی واقعی و استانداردهای جهانی
            کنار هم قرار می‌گیرند.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 md:gap-4 shrink-0">
          {[
            { icon: "school", label: "آموزش تخصصی" },
            { icon: "groups", label: "جامعه یادگیرندگان" },
            { icon: "verified", label: "کیفیت تضمین‌شده" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-inverse-on-surface/15 bg-inverse-on-surface/5 backdrop-blur-sm"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/20 text-inverse-primary">
                <Icon name={item.icon} size={20} />
              </span>
              <span className="text-sm font-medium text-inverse-on-surface/90 whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <PublicLayout activeLink="درباره ما">
      <main>
        <nav className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4 text-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary">
            خانه
          </Link>
          <span className="mx-2">›</span>
          <span className="text-on-surface">درباره ما</span>
        </nav>

        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-12">
          <AboutHero />

          <p className="text-lg text-on-surface-variant leading-relaxed text-justify mb-8 max-w-3xl">
            آکادمی آنلاین با هدف ارائه آموزش‌های باکیفیت در حوزه برنامه‌نویسی و
            فناوری، فضایی امن و حرفه‌ای برای یادگیری فراهم کرده است. ما
            معتقدیم هر فردی با دسترسی به منابع درست می‌تواند مسیر شغلی خود را
            متحول کند.
          </p>

          <div className="bg-primary-fixed/30 border-s-4 border-primary rounded-xl p-6 mb-10 space-y-4">
            <div className="flex items-center gap-3 text-on-surface">
              <Icon name="school" className="text-primary" />
              <p className="text-base">
                این پروژه برای کارآموزی دانشگاه فنی حرفه‌ای شهید بهشتی کرج است
              </p>
            </div>
            <div className="flex items-center gap-3 text-on-surface">
              <Icon name="person" className="text-primary" />
              <p className="text-base">سازنده: ماهان رفوشه</p>
            </div>
            <div className="flex items-center gap-3 text-on-surface">
              <Icon name="badge" className="text-primary" />
              <p className="text-base">
                استاد کارآموزی: مهندس مرضیه باروتکار
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 rtl-shadow">
              <Icon name="headset_mic" className="text-4xl text-primary mb-4" />
              <h3 className="text-xl font-bold text-on-surface mb-2">
                پشتیبانی همیشگی
              </h3>
              <p className="text-on-surface-variant">
                تیم پشتیبانی ما در تمامی مراحل یادگیری همراه شماست.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 rtl-shadow">
              <Icon name="verified" className="text-4xl text-primary mb-4" />
              <h3 className="text-xl font-bold text-on-surface mb-2">
                کیفیت آموزشی
              </h3>
              <p className="text-on-surface-variant">
                ارائه محتوای ویدئویی با بالاترین استانداردهای بصری و علمی.
              </p>
            </div>
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}
