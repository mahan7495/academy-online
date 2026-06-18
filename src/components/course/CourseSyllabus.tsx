"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { getCourseWatchHref } from "@/lib/course-watch";
import type { CourseChapter } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type CourseSyllabusProps = {
  courseSlug: string;
  chapters: CourseChapter[];
};

export function CourseSyllabus({ courseSlug, chapters }: CourseSyllabusProps) {
  const router = useRouter();
  const { isReady, hasCourseAccess, getLastWatchedChapter } = useAuth();
  const hasFullAccess = isReady && hasCourseAccess(courseSlug);

  const lastWatchedId = useMemo(
    () => (hasFullAccess ? getLastWatchedChapter(courseSlug) : null),
    [courseSlug, getLastWatchedChapter, hasFullAccess],
  );

  const [openId, setOpenId] = useState<number | null>(
    chapters.find((chapter) => !chapter.locked)?.id ?? null,
  );

  useEffect(() => {
    if (hasFullAccess && lastWatchedId) {
      setOpenId(lastWatchedId);
    }
  }, [hasFullAccess, lastWatchedId]);

  function isChapterLocked(chapter: CourseChapter) {
    return chapter.locked && !hasFullAccess;
  }

  function handleChapterClick(chapter: CourseChapter) {
    if (hasFullAccess) {
      router.push(getCourseWatchHref(courseSlug, chapter.id));
      return;
    }

    if (!isChapterLocked(chapter)) {
      setOpenId(openId === chapter.id ? null : chapter.id);
    }
  }

  return (
    <div className="space-y-3">
      {chapters.map((chapter) => {
        const locked = isChapterLocked(chapter);
        const isOpen = openId === chapter.id;
        const canExpand = !locked && !hasFullAccess;
        const isLastWatched = hasFullAccess && chapter.id === lastWatchedId;

        return (
          <div
            key={chapter.id}
            className={cn(
              "rounded-xl overflow-hidden border transition-colors",
              (isOpen && canExpand) || isLastWatched
                ? "bg-primary-fixed/70 border-primary/30"
                : "bg-surface-container-lowest border-outline-variant",
            )}
          >
            <button
              type="button"
              disabled={locked}
              onClick={() => handleChapterClick(chapter)}
              className={cn(
                "w-full flex items-center justify-between gap-4 p-4 md:p-5 transition-colors",
                !locked && "hover:bg-surface-container-low cursor-pointer",
                locked && "cursor-default",
              )}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0",
                    (isOpen && canExpand) || isLastWatched
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container text-on-surface-variant",
                  )}
                >
                  {chapter.id.toLocaleString("fa-IR", {
                    minimumIntegerDigits: 2,
                  })}
                </span>
                <div className="flex flex-col items-start min-w-0">
                  <span
                    className={cn(
                      "font-semibold text-start",
                      locked
                        ? "text-on-surface-variant/80"
                        : "text-on-surface",
                    )}
                  >
                    {chapter.title}
                  </span>
                  {isLastWatched && (
                    <span className="text-xs text-primary font-medium mt-1">
                      آخرین ویدیوی مشاهده‌شده
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 text-on-surface-variant text-sm shrink-0">
                {locked ? (
                  <Icon name="lock" size={20} className="opacity-60" />
                ) : hasFullAccess ? (
                  <>
                    <span className="hidden sm:inline text-on-surface-variant">
                      {chapter.duration}
                    </span>
                    <Icon name="play_circle" size={22} className="text-primary" />
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline text-on-surface-variant">
                      {chapter.duration}
                    </span>
                    <Icon
                      name={isOpen ? "expand_less" : "expand_more"}
                      size={22}
                      className="text-primary"
                    />
                  </>
                )}
              </div>
            </button>

            {isOpen && canExpand && (
              <div className="px-5 pb-5 pt-0">
                <div className="flex items-center gap-3 py-3 px-4 bg-surface-container-lowest/80 rounded-lg text-sm text-on-surface-variant border border-outline-variant/40">
                  <Icon name="play_circle" size={20} className="text-primary" />
                  <span>مدت زمان: {chapter.duration}</span>
                  <span className="ms-auto text-primary text-xs font-bold">
                    پیش‌نمایش رایگان
                  </span>
                </div>
              </div>
            )}

            {hasFullAccess && isLastWatched && (
              <div className="px-5 pb-5 pt-0">
                <Link
                  href={getCourseWatchHref(courseSlug, chapter.id)}
                  className="flex items-center gap-3 py-3 px-4 bg-surface-container-lowest/80 rounded-lg text-sm text-on-surface border border-outline-variant/40 hover:border-primary/40 hover:bg-primary-fixed/30 transition-colors"
                >
                  <Icon name="play_circle" size={20} className="text-primary" />
                  <span>ادامه از همین درس</span>
                  <span className="ms-auto text-primary text-xs font-bold">
                    {chapter.duration}
                  </span>
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
