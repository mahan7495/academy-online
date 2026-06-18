import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Teacher } from "@/lib/teachers-data";
import { cn } from "@/lib/utils";

type InstructorCardProps = {
  teacher: Teacher;
};

export function InstructorCard({ teacher }: InstructorCardProps) {
  return (
    <article className="instructor-card-hover bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col items-center text-center h-full">
      <div className="relative w-32 h-32 mb-6 shrink-0">
        <div
          className={cn(
            "absolute inset-0 rounded-full blur-md",
            teacher.glowClass === "secondary"
              ? "bg-secondary/10"
              : "bg-primary/10",
          )}
          aria-hidden
        />
        <Image
          src={teacher.avatar}
          alt={teacher.name}
          width={128}
          height={128}
          unoptimized
          className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-sm"
        />
      </div>

      <Link
        href={`/teachers/${teacher.id}`}
        className="text-lg font-semibold text-on-surface mb-1 hover:text-primary transition-colors"
      >
        {teacher.name}
      </Link>
      <p className="text-sm text-on-surface-variant mb-4 leading-relaxed min-h-[2.5rem]">
        {teacher.title}
      </p>

      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <span className="bg-surface-container-high px-3 py-1 rounded-full inline-flex items-center gap-1">
          <Icon name="school" size={16} className="text-primary" />
          <span className="text-xs text-on-surface-variant">
            {teacher.courseCount.toLocaleString("fa-IR")} دوره
          </span>
        </span>
        <span className="bg-surface-container-high px-3 py-1 rounded-full inline-flex items-center gap-1">
          <Icon name="groups" size={16} className="text-primary" />
          <span className="text-xs text-on-surface-variant">
            {teacher.studentCount.toLocaleString("fa-IR")} دانشجو
          </span>
        </span>
      </div>

      <div className="flex justify-center gap-4 mb-6 text-on-surface-variant">
        {teacher.socialIcons.map((icon) => (
          <span
            key={icon}
            className="hover:text-primary transition-colors"
            aria-hidden
          >
            <Icon name={icon} />
          </span>
        ))}
      </div>

      <Link
        href={`/teachers/${teacher.id}`}
        className="mt-auto w-full border-2 border-primary text-primary py-2.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-on-primary transition-all active:scale-95"
      >
        مشاهده دوره‌ها
      </Link>
    </article>
  );
}
