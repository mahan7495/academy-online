"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CourseCard } from "@/components/course/CourseCard";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { useEnrolledCourses } from "@/hooks/useEnrolledCourses";
import { getCourseChapter, user } from "@/lib/mock-data";

export function DashboardOverview() {
  const router = useRouter();
  const { isReady, isLoggedIn, getContinueLearningHref } = useAuth();
  const {
    enrolledCourses,
    enrolledCount,
    continueCourse,
    getLastWatchedChapter,
  } = useEnrolledCourses();

  useEffect(() => {
    if (isReady && !isLoggedIn) {
      router.replace("/login");
    }
  }, [isReady, isLoggedIn, router]);

  if (!isReady || !isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-on-surface-variant">در حال بارگذاری...</p>
      </div>
    );
  }

  const previewCourses = enrolledCourses.slice(0, 3);
  const lastChapter =
    continueCourse &&
    getCourseChapter(
      continueCourse.slug,
      getLastWatchedChapter(continueCourse.slug),
    );

  return (
    <>
      <DashboardHeader />

      <div className="max-w-container-max mx-auto p-margin-mobile md:p-margin-desktop pb-24">
        <div className="mb-10 text-right">
          <h2 className="text-3xl font-bold text-on-surface mb-2">پیشخوان</h2>
          <p className="text-lg text-on-surface-variant">
            امروز برای یادگیری چه برنامه‌ای دارید؟
          </p>
        </div>

        <div className="mb-12">
          <DashboardStats activeCourses={enrolledCount} />
        </div>

        {continueCourse && lastChapter && (
          <section className="mb-12">
            <h3 className="text-xl font-semibold text-on-surface mb-4">
              ادامه یادگیری
            </h3>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden rtl-shadow grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2 relative aspect-video lg:aspect-auto lg:min-h-[220px]">
                <Image
                  src={continueCourse.image}
                  alt={continueCourse.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="lg:col-span-3 p-6 md:p-8 flex flex-col justify-center">
                <span className="text-xs font-bold text-primary mb-2">
                  {continueCourse.tag ?? continueCourse.category}
                </span>
                <h4 className="text-xl md:text-2xl font-bold text-on-surface mb-2">
                  {continueCourse.title}
                </h4>
                <p className="text-sm text-on-surface-variant mb-6">
                  آخرین درس: {lastChapter.title} — {lastChapter.duration}
                </p>
                {continueCourse.progress !== undefined && (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-on-surface-variant">پیشرفت دوره</span>
                      <span className="font-bold text-primary">
                        {continueCourse.progress.toLocaleString("fa-IR")}٪
                      </span>
                    </div>
                    <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${continueCourse.progress}%` }}
                      />
                    </div>
                  </div>
                )}
                <Link
                  href={getContinueLearningHref(continueCourse.slug)}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors w-max"
                >
                  <Icon name="play_arrow" filled size={20} />
                  ادامه از همین درس
                </Link>
              </div>
            </div>
          </section>
        )}

        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-on-surface">
              دوره‌های اخیر
            </h3>
            {enrolledCourses.length > 0 && (
              <Link
                href="/dashboard/courses"
                className="text-primary font-bold hover:underline text-sm"
              >
                مشاهده همه
              </Link>
            )}
          </div>

          {previewCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {previewCourses.map((course) => (
                <CourseCard
                  key={course.slug}
                  course={course}
                  variant="enrolled"
                  continueHref={getContinueLearningHref(course.slug)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-10 text-center rtl-shadow">
              <Icon
                name="school"
                className="text-primary mb-4"
                size={48}
              />
              <p className="text-on-surface-variant mb-4">
                هنوز در دوره‌ای ثبت‌نام نکرده‌اید.
              </p>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors"
              >
                مشاهده دوره‌ها
              </Link>
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-gutter">
          <div className="lg:col-span-3 bg-gradient-to-br from-primary to-primary-container p-8 rounded-2xl text-on-primary relative overflow-hidden rtl-shadow">
            <div className="relative z-10 flex flex-col h-full justify-center">
              <h3 className="text-3xl font-bold mb-4">
                آیا برای چالش جدید آماده‌اید؟
              </h3>
              <p className="text-lg mb-8 opacity-90 max-w-md">
                تمرینات هفته چهارم دوره مدل‌های زبانی اکنون در دسترس است. با
                حل این تمرینات، گواهینامه میانی خود را دریافت کنید.
              </p>
              {continueCourse && (
                <Link
                  href={getContinueLearningHref(continueCourse.slug)}
                  className="bg-white text-primary px-8 py-3 rounded-xl font-extrabold w-max hover:scale-105 transition-transform duration-200"
                >
                  مشاهده تمرینات
                </Link>
              )}
            </div>
            <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute right-10 top-10 w-32 h-32 bg-on-primary-container/20 rounded-full blur-2xl" />
          </div>

          <div className="lg:col-span-2 bg-surface-container-high p-8 rounded-2xl border border-outline-variant/30 rtl-shadow flex flex-col items-center justify-center text-center">
            <Icon
              name="workspace_premium"
              className="text-6xl text-primary mb-4"
              filled
            />
            <h3 className="text-xl font-semibold text-on-surface mb-2">
              امتیازات فعلی شما
            </h3>
            <p className="text-5xl font-bold text-primary mb-2">
              {user.stats.points.toLocaleString("fa-IR")}
            </p>
            <p className="text-sm text-on-surface-variant">
              رتبه {user.stats.rank.toLocaleString("fa-IR")} در بین دانشجویان
              این ماه
            </p>
            <button
              type="button"
              className="mt-6 font-bold text-primary hover:bg-primary-fixed py-2 px-6 rounded-lg transition-colors border border-primary/20"
            >
              مشاهده جدول رده‌بندی
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
