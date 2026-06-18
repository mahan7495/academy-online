"use client";

import { useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { courses, type Course } from "@/lib/mock-data";

export function useEnrolledCourses() {
  const { isReady, isLoggedIn, enrolledSlugs, getLastWatchedChapter } =
    useAuth();

  const enrolledCourses = useMemo(
    () => courses.filter((course) => enrolledSlugs.includes(course.slug)),
    [enrolledSlugs],
  );

  const continueCourse = useMemo((): Course | undefined => {
    if (enrolledCourses.length === 0) return undefined;

    const withProgress = enrolledCourses.find(
      (course) => course.progress !== undefined,
    );
    return withProgress ?? enrolledCourses[0];
  }, [enrolledCourses]);

  return {
    isReady,
    isLoggedIn,
    enrolledCourses,
    enrolledCount: enrolledCourses.length,
    continueCourse,
    getLastWatchedChapter,
  };
}
