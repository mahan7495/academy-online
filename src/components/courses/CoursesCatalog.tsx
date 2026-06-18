"use client";

import { useMemo, useState } from "react";
import { CatalogCourseCard } from "@/components/course/CatalogCourseCard";
import { FilterDropdown } from "@/components/courses/FilterDropdown";
import { Icon } from "@/components/ui/Icon";
import { courses, type Course } from "@/lib/mock-data";

const sortOptions = [
  { value: "newest", label: "جدیدترین" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "popular", label: "محبوب‌ترین" },
] as const;

const categoryFilters = [
  { value: "all", label: "همه" },
  { value: "هوش مصنوعی", label: "هوش مصنوعی" },
  { value: "پایتون", label: "پایتون" },
  { value: "کوانتوم", label: "کوانتوم" },
];

type SortValue = (typeof sortOptions)[number]["value"];

function sortCourses(list: Course[], sort: SortValue): Course[] {
  const items = [...list];
  switch (sort) {
    case "newest":
      return items.sort((a, b) => {
        const indexA = courses.findIndex((course) => course.slug === a.slug);
        const indexB = courses.findIndex((course) => course.slug === b.slug);
        return indexB - indexA;
      });
    case "price-asc":
      return items.sort(
        (a, b) =>
          (a.catalogPrice ?? a.price) - (b.catalogPrice ?? b.price),
      );
    case "price-desc":
      return items.sort(
        (a, b) =>
          (b.catalogPrice ?? b.price) - (a.catalogPrice ?? a.price),
      );
    case "popular":
      return items.sort((a, b) => b.downloadCount - a.downloadCount);
    default:
      return items;
  }
}

export function CoursesCatalog() {
  const [sort, setSort] = useState<SortValue>("newest");
  const [category, setCategory] = useState("all");

  const filteredCourses = useMemo(() => {
    const byCategory =
      category === "all"
        ? courses
        : courses.filter((c) => c.category === category);
    return sortCourses(byCategory, sort);
  }, [sort, category]);

  const activeCategoryLabel =
    categoryFilters.find((f) => f.value === category)?.label ?? "همه";

  const activeSortLabel =
    sortOptions.find((option) => option.value === sort)?.label ?? "جدیدترین";

  return (
    <div>
      <div className="relative z-30 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 overflow-visible">
        <FilterDropdown
          items={categoryFilters}
          value={category}
          onChange={setCategory}
          ariaLabel="دسته‌بندی دوره‌ها"
        />

        <FilterDropdown
          items={sortOptions.map((opt) => ({
            value: opt.value,
            label: opt.label,
          }))}
          value={sort}
          onChange={(value) => setSort(value as SortValue)}
          ariaLabel="مرتب‌سازی دوره‌ها"
          triggerLabel="فیلترهای پیشرفته"
          leadingIcon="tune"
          className="sm:w-[240px]"
        />
      </div>

      {category !== "all" && (
        <p className="text-sm text-on-surface-variant mb-6">
          {filteredCourses.length.toLocaleString("fa-IR")} دوره در دسته «
          {activeCategoryLabel}» — مرتب‌سازی: {activeSortLabel}
        </p>
      )}

      {category === "all" && sort !== "newest" && (
        <p className="text-sm text-on-surface-variant mb-6">
          مرتب‌سازی بر اساس: {activeSortLabel}
        </p>
      )}

      {filteredCourses.length === 0 ? (
        <div className="text-center py-20 text-on-surface-variant">
          <Icon name="search_off" className="text-5xl mb-4 opacity-40" />
          <p>دوره‌ای با این فیلتر یافت نشد.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
          {filteredCourses.map((course) => (
            <CatalogCourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
