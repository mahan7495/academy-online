"use client";

import { CoursesCatalog } from "@/components/courses/CoursesCatalog";
import { PublicLayout } from "@/components/layout/PublicLayout";

export function AllCoursesView() {
  return (
    <PublicLayout activeLink="دوره‌ها">
      <main className="bg-background min-h-screen">
        <section className="bg-surface-container-low border-b border-outline-variant/50">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16">
            <h1 className="text-3xl md:text-5xl font-bold text-on-surface mb-4">
              تمام دوره‌ها
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl">
              مهارت‌های آینده را با دوره‌های تخصصی ما بیاموزید.
            </p>
          </div>
        </section>

        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 md:py-12">
          <CoursesCatalog />
        </section>
      </main>
    </PublicLayout>
  );
}
