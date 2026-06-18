import Image from "next/image";
import Link from "next/link";
import { DownloadCountBadge } from "@/components/course/DownloadCountBadge";
import { AvatarImage } from "@/components/ui/AvatarImage";
import { Icon } from "@/components/ui/Icon";
import type { Course } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

type CourseCardProps = {
  course: Course;
  variant?: "catalog" | "enrolled";
  continueHref?: string;
};

export function CourseCard({
  course,
  variant = "catalog",
  continueHref,
}: CourseCardProps) {
  const courseHref = `/courses/${course.slug}`;
  const watchHref = continueHref ?? courseHref;

  if (variant === "enrolled") {
    return (
      <div className="course-card-hover bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
        <Link href={courseHref} className="block relative aspect-video">
          <Image
            src={course.image}
            alt={course.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {course.badge && (
            <span className="absolute top-4 start-4 bg-primary text-on-primary px-3 py-1 rounded-lg text-xs font-bold">
              {course.badge}
            </span>
          )}
          {course.tag && (
            <span className="absolute top-3 start-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">
              {course.tag}
            </span>
          )}
        </Link>

        <div className="p-6 flex flex-col flex-grow">
          <Link href={courseHref} className="block mb-4">
            <h4 className="text-xl font-semibold text-on-surface line-clamp-2 hover:text-primary transition-colors">
              {course.title}
            </h4>
          </Link>

          {course.progress !== undefined && (
            <div className="mt-auto">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-on-surface-variant">
                  میزان پیشرفت
                </span>
                <span className="text-xs text-primary font-bold">
                  {course.progress.toLocaleString("fa-IR")}٪
                </span>
              </div>
              <div className="w-full bg-surface-container h-2 rounded-full mb-6 relative overflow-hidden">
                <div
                  className="h-full bg-primary absolute start-0 rounded-full"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <Link
                href={watchHref}
                className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <Icon name="play_arrow" filled size={18} />
                ادامه یادگیری
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <Link
      href={courseHref}
      className="course-card-hover bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-video">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {course.badge && (
          <span className="absolute top-4 start-4 bg-primary text-on-primary px-3 py-1 rounded-lg text-xs font-bold">
            {course.badge}
          </span>
        )}
        <div className="absolute bottom-3 end-3">
          <DownloadCountBadge count={course.downloadCount} />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-xl font-semibold text-on-surface mb-4 line-clamp-2">
          {course.title}
        </h4>

        <div className="flex items-center gap-3 mb-6">
          <div className="shrink-0 border border-outline-variant rounded-full overflow-hidden">
            <AvatarImage
              src={course.instructorAvatar}
              alt={course.instructor}
              size={40}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-on-surface">
              {course.instructor}
            </span>
            <div className="flex items-center gap-1">
              <Icon name="star" className="text-amber-500" filled size={14} />
              <span className="text-xs text-secondary">
                {course.rating.toLocaleString("fa-IR")}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-auto flex justify-between items-center pt-4 border-t border-outline-variant">
          <span className="text-xl font-semibold text-primary">
            {formatPrice(course.price)}
          </span>
          <span
            className="bg-surface-container text-primary p-2 rounded-lg group-hover:bg-primary group-hover:text-on-primary transition-colors"
            aria-hidden
          >
            <Icon name="visibility" />
          </span>
        </div>
      </div>
    </Link>
  );
}
