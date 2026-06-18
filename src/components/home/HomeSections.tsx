import Image from "next/image";
import Link from "next/link";
import { CourseCard } from "@/components/course/CourseCard";
import { Icon } from "@/components/ui/Icon";
import { courses } from "@/lib/mock-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[60%] bg-primary-container rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[50%] bg-secondary-container rounded-full blur-[100px]" />
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start space-y-8">
          <span className="inline-flex items-center px-4 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-sm font-bold shadow-sm">
            🔥 جدیدترین متدهای آموزشی
          </span>
          <h2 className="text-2xl md:text-5xl font-bold text-on-surface leading-tight">
            مسیر پیشرفت حرفه‌ای خود را{" "}
            <br className="hidden md:block" />
            از امروز شروع کنید
          </h2>
          <p className="text-lg text-secondary max-w-xl">
            با دسترسی به برترین اساتید و دوره‌های تخصصی، مهارت‌های خود را
            ارتقا دهید. از هوش مصنوعی تا طراحی معماری، هر آنچه برای آینده
            نیاز دارید اینجاست.
          </p>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Link
              href="/#courses"
              className="flex-1 md:flex-none bg-primary text-on-primary px-10 py-4 rounded-xl text-xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95 text-center"
            >
              شروع یادگیری
            </Link>
            <Link
              href="/contact"
              className="flex-1 md:flex-none border-2 border-outline text-primary px-10 py-4 rounded-xl text-xl font-semibold hover:bg-surface-container-low transition-all active:scale-95 text-center"
            >
              مشاوره
            </Link>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-primary opacity-5 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700" />
          <Image
            src="/images/hero.png"
            alt="Education Illustration"
            width={640}
            height={480}
            className="relative w-full h-auto object-contain rounded-3xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}

export function CourseGridSection() {
  return (
    <section className="bg-surface-container-low py-12" id="courses">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-end mb-12">
        <div className="flex flex-col items-start gap-2">
          <h3 className="text-3xl font-bold text-on-surface">محبوب‌ترین دوره‌ها</h3>
          <div className="h-1.5 w-24 bg-primary rounded-full" />
        </div>
        <Link
          href="/courses"
          className="group flex items-center gap-1 text-primary font-bold text-sm"
        >
          مشاهده همه
          <Icon
            name="chevron_left"
            className="transition-transform group-hover:-translate-x-1"
          />
        </Link>
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {courses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </section>
  );
}
