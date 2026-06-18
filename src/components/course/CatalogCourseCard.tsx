import Image from "next/image";
import Link from "next/link";
import { DownloadCountBadge } from "@/components/course/DownloadCountBadge";
import { Icon } from "@/components/ui/Icon";
import type { Course } from "@/lib/mock-data";
import { cn, formatPrice } from "@/lib/utils";

type CatalogCourseCardProps = {
  course: Course;
};

const badgeStyles: Record<
  NonNullable<Course["catalogBadge"]>,
  string
> = {
  PREMIUM: "bg-primary text-on-primary",
  NEW: "bg-tertiary-container text-on-tertiary",
  HOT: "bg-error-container text-on-error-container",
};

export function CatalogCourseCard({ course }: CatalogCourseCardProps) {
  const displayTitle = course.catalogTitle ?? course.title;
  const displayPrice = course.catalogPrice ?? course.price;

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group bg-surface-container-lowest border border-outline-variant/60 rounded-2xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-[0_12px_32px_rgba(53,37,205,0.12)] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={course.image}
          alt={displayTitle}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        {course.catalogBadge && (
          <span
            className={cn(
              "absolute top-4 start-4 px-3 py-1 rounded-md text-[11px] font-bold tracking-wide",
              badgeStyles[course.catalogBadge],
            )}
          >
            {course.catalogBadge}
          </span>
        )}
        <div className="absolute bottom-3 end-3">
          <DownloadCountBadge count={course.downloadCount} />
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-base md:text-lg font-bold text-on-surface mb-4 line-clamp-2 leading-relaxed min-h-[3.5rem]">
          {displayTitle}
        </h3>

        <div className="flex items-center gap-2 text-on-surface-variant mb-5">
          <Icon name="person" size={18} className="text-secondary shrink-0" />
          <span className="text-sm">{course.instructor}</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-outline-variant">
          <div className="flex items-center gap-3">
            <span className="bg-primary text-on-primary p-2.5 rounded-xl group-hover:bg-primary-container transition-colors shadow-md shadow-primary/20 shrink-0">
              <Icon name="arrow_back" size={22} />
            </span>
            <span className="text-xs text-on-surface-variant whitespace-nowrap">
              قیمت دوره
            </span>
          </div>
          <p className="text-lg md:text-xl font-bold text-primary">
            {formatPrice(displayPrice)}
          </p>
        </div>
      </div>
    </Link>
  );
}
