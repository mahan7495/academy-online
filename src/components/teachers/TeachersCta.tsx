import Image from "next/image";
import Link from "next/link";
import { teachCtaIllustration } from "@/lib/teachers-data";

export function TeachersCta() {
  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 md:py-16">
      <div className="bg-primary-fixed-dim rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 border border-primary/10">
        <div className="md:w-1/2 text-center md:text-start">
          <h2 className="text-2xl md:text-3xl font-bold text-on-primary-fixed mb-4">
            شما هم می‌توانید استاد ما باشید!
          </h2>
          <p className="text-base text-on-secondary-fixed-variant mb-8 leading-relaxed">
            اگر در حوزه‌ای تخصص دارید و علاقه‌مند به اشتراک‌گذاری دانش خود
            هستید، به جمع اساتید آکادمی بپیوندید و با ما در مسیر رشد تکنولوژی
            همراه شوید.
          </p>
          <Link
            href="/contact"
            className="inline-flex bg-primary text-on-primary px-8 py-3 rounded-xl text-sm font-medium hover:bg-primary-container transition-colors active:scale-95"
          >
            درخواست تدریس
          </Link>
        </div>

        <div className="md:w-1/3 shrink-0">
          <div className="relative group">
            <div
              className="absolute -inset-1 bg-gradient-to-r from-primary to-surface-tint rounded-full blur opacity-25 group-hover:opacity-50 transition duration-700"
              aria-hidden
            />
            <Image
              src={teachCtaIllustration}
              alt="تدریس در آکادمی"
              width={256}
              height={256}
              unoptimized
              className="relative w-48 h-48 md:w-64 md:h-64 object-contain mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
