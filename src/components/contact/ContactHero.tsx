import { Icon } from "@/components/ui/Icon";

export function ContactHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl md:rounded-3xl mb-10 min-h-[220px] md:min-h-[260px] border border-inverse-on-surface/10">
      <div className="absolute inset-0 bg-inverse-surface" />

      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(195,192,255,0.55) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <div
        className="absolute -top-20 -start-20 w-72 h-72 rounded-full bg-primary/35 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-24 -end-10 w-80 h-80 rounded-full bg-primary-container/25 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 px-6 py-10 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-inverse-on-surface/20 bg-inverse-on-surface/5 text-inverse-primary text-xs font-medium mb-5">
            <Icon name="support_agent" size={16} />
            پشتیبانی آکادمی آنلاین
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-inverse-on-surface mb-4 leading-tight">
            تماس با ما
          </h1>
          <p className="text-base md:text-lg text-inverse-on-surface/75 leading-relaxed">
            سوالی دارید یا به راهنمایی نیاز دارید؟ تیم ما آماده پاسخگویی
            و همراهی شما در مسیر یادگیری است.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {[
            { icon: "schedule", label: "پاسخ تا ۲۴ ساعت" },
            { icon: "forum", label: "پشتیبانی فارسی" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-inverse-on-surface/15 bg-inverse-on-surface/5"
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
