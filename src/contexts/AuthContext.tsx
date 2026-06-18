"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getCourseWatchHref } from "@/lib/course-watch";
import {
  getDefaultEnrolledSlugs,
  getDefaultLastWatchedMap,
} from "@/lib/mock-data";

const LOGGED_IN_KEY = "academy-logged-in";
const ENROLLED_KEY = "academy-enrolled";
const LAST_WATCHED_KEY = "academy-last-watched";

type AuthContextValue = {
  isLoggedIn: boolean;
  isReady: boolean;
  enrolledSlugs: string[];
  login: () => void;
  logout: () => void;
  isEnrolled: (slug: string) => boolean;
  enrollCourse: (slug: string) => void;
  unenrollCourse: (slug: string) => void;
  toggleEnrollment: (slug: string) => void;
  getLastWatchedChapter: (slug: string) => number;
  setLastWatchedChapter: (slug: string, chapterId: number) => void;
  getContinueLearningHref: (slug: string) => string;
  hasCourseAccess: (slug: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readEnrolledSlugs(): string[] {
  if (typeof window === "undefined") return getDefaultEnrolledSlugs();

  const stored = localStorage.getItem(ENROLLED_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      /* fall through */
    }
  }

  return getDefaultEnrolledSlugs();
}

function readLastWatchedMap(): Record<string, number> {
  if (typeof window === "undefined") return getDefaultLastWatchedMap();

  const stored = localStorage.getItem(LAST_WATCHED_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, number>;
      }
    } catch {
      /* fall through */
    }
  }

  return getDefaultLastWatchedMap();
}

function persistEnrolledSlugs(slugs: string[]) {
  localStorage.setItem(ENROLLED_KEY, JSON.stringify(slugs));
}

function persistLastWatchedMap(map: Record<string, number>) {
  localStorage.setItem(LAST_WATCHED_KEY, JSON.stringify(map));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [enrolledSlugs, setEnrolledSlugs] = useState<string[]>([]);
  const [lastWatchedMap, setLastWatchedMap] = useState<Record<string, number>>(
    {},
  );
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem(LOGGED_IN_KEY) === "true";
    const slugs = readEnrolledSlugs();
    const watched = readLastWatchedMap();
    setIsLoggedIn(loggedIn);
    setEnrolledSlugs(slugs);
    setLastWatchedMap(watched);
    setIsReady(true);
  }, []);

  const login = useCallback(() => {
    localStorage.setItem(LOGGED_IN_KEY, "true");
    const slugs = readEnrolledSlugs();
    const watched = readLastWatchedMap();
    persistEnrolledSlugs(slugs);
    persistLastWatchedMap(watched);
    setIsLoggedIn(true);
    setEnrolledSlugs(slugs);
    setLastWatchedMap(watched);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(LOGGED_IN_KEY);
    setIsLoggedIn(false);
  }, []);

  const enrollCourse = useCallback((slug: string) => {
    setEnrolledSlugs((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      persistEnrolledSlugs(next);
      return next;
    });
    setLastWatchedMap((prev) => {
      if (prev[slug]) return prev;
      const next = { ...prev, [slug]: 1 };
      persistLastWatchedMap(next);
      return next;
    });
  }, []);

  const unenrollCourse = useCallback((slug: string) => {
    setEnrolledSlugs((prev) => {
      const next = prev.filter((s) => s !== slug);
      persistEnrolledSlugs(next);
      return next;
    });
  }, []);

  const toggleEnrollment = useCallback((slug: string) => {
    setEnrolledSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      persistEnrolledSlugs(next);
      return next;
    });
  }, []);

  const isEnrolled = useCallback(
    (slug: string) => enrolledSlugs.includes(slug),
    [enrolledSlugs],
  );

  const hasCourseAccess = useCallback(
    (slug: string) => isLoggedIn && enrolledSlugs.includes(slug),
    [isLoggedIn, enrolledSlugs],
  );

  const getLastWatchedChapter = useCallback(
    (slug: string) => lastWatchedMap[slug] ?? 1,
    [lastWatchedMap],
  );

  const setLastWatchedChapter = useCallback((slug: string, chapterId: number) => {
    setLastWatchedMap((prev) => {
      if (prev[slug] === chapterId) return prev;
      const next = { ...prev, [slug]: chapterId };
      persistLastWatchedMap(next);
      return next;
    });
  }, []);

  const getContinueLearningHref = useCallback(
    (slug: string) =>
      getCourseWatchHref(slug, lastWatchedMap[slug] ?? 1),
    [lastWatchedMap],
  );

  const value = useMemo(
    () => ({
      isLoggedIn,
      isReady,
      enrolledSlugs,
      login,
      logout,
      isEnrolled,
      enrollCourse,
      unenrollCourse,
      toggleEnrollment,
      getLastWatchedChapter,
      setLastWatchedChapter,
      getContinueLearningHref,
      hasCourseAccess,
    }),
    [
      isLoggedIn,
      isReady,
      enrolledSlugs,
      login,
      logout,
      isEnrolled,
      enrollCourse,
      unenrollCourse,
      toggleEnrollment,
      getLastWatchedChapter,
      setLastWatchedChapter,
      getContinueLearningHref,
      hasCourseAccess,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
