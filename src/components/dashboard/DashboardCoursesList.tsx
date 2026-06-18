"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CourseCard } from "@/components/course/CourseCard";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { useEnrolledCourses } from "@/hooks/useEnrolledCourses";

export function DashboardCoursesList() {
  const router = useRouter();
  const { isReady, isLoggedIn, getContinueLearningHref } = useAuth();
  const { enrolledCourses, enrolledCount } = useEnrolledCourses();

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

  return (
    <>
      <DashboardHeader title="دوره‌های من" />

      <div className="max-w-container-max mx-auto p-margin-mobile md:p-margin-desktop pb-24">
        <div className="mb-10 text-right">
          <h2 className="text-3xl font-bold text-on-surface mb-2">دوره‌های من</h2>
          <p className="text-lg text-on-surface-variant">
            {enrolledCount > 0
              ? `${enrolledCount.toLocaleString("fa-IR")} دوره فعال در حال یادگیری`
              : "لیست دوره‌های ثبت‌نام‌شده شما"}
          </p>
        </div>

        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {enrolledCourses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                variant="enrolled"
                continueHref={getContinueLearningHref(course.slug)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-12 text-center rtl-shadow max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center mx-auto mb-6">
              <Icon name="school" className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">
              هنوز دوره‌ای ندارید
            </h3>
            <p className="text-on-surface-variant mb-6">
              برای شروع یادگیری، یک دوره انتخاب کنید و ثبت‌نام کنید.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors"
            >
              <Icon name="library_books" size={20} />
              مرور دوره‌ها
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
