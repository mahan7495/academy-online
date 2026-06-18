"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "signup";

function AuthPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { login } = useAuth();
  const initialMode =
    searchParams.get("mode") === "signup" ? "signup" : "login";

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [visible, setVisible] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  function toggleMode() {
    setVisible(false);
    setTimeout(() => {
      const next = mode === "login" ? "signup" : "login";
      setMode(next);
      router.replace(next === "signup" ? "/login?mode=signup" : "/login", {
        scroll: false,
      });
      setVisible(true);
    }, 200);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login();
    router.push("/dashboard");
  }

  const isLogin = mode === "login";

  return (
    <main className="min-h-screen flex flex-row-reverse">
      <section className="hidden lg:flex lg:w-1/2 bg-surface-container-low flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full -ml-48 -mb-48 blur-3xl" />
        <div className="z-10 text-center flex flex-col items-center max-w-lg">
          <div className="mb-8 p-6 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant">
            <Image
              src="/images/hero.png"
              alt="آکادمی آنلاین"
              width={400}
              height={300}
              className="w-full h-auto object-contain max-w-sm"
            />
          </div>
          <h1 className="text-primary text-3xl font-bold mb-4">آکادمی آنلاین</h1>
          <p className="text-on-surface-variant text-lg text-center leading-relaxed">
            مسیر یادگیری حرفه‌ای خود را از اینجا آغاز کنید. به هزاران دانشجو
            در پلتفرم آموزشی ما بپیوندید.
          </p>
        </div>
        <div className="absolute bottom-12 flex items-center gap-4 text-on-surface-variant opacity-60">
          <span className="text-xs">اعتبار آموزشی بین‌المللی</span>
          <div className="w-1 h-1 bg-outline rounded-full" />
          <span className="text-xs">دسترسی مادام‌العمر</span>
        </div>
      </section>

      <section className="w-full lg:w-1/2 bg-surface-container-lowest flex flex-col justify-center items-center px-margin-mobile md:px-gutter lg:px-24 py-12 min-h-screen">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex flex-col items-center mb-8">
            <Link href="/">
              <h1 className="text-primary text-2xl font-bold mb-2">
                آکادمی آنلاین
              </h1>
            </Link>
          </div>

          <div
            className={cn("form-transition", visible ? "opacity-100" : "opacity-0")}
          >
            <div className="mb-10 text-right">
              <h2 className="text-on-surface text-3xl font-bold mb-3">
                {isLogin ? "ورود به حساب" : "ثبت‌نام در آکادمی"}
              </h2>
              <p className="text-on-surface-variant text-base">
                {isLogin
                  ? "لطفاً اطلاعات خود را برای ورود به حساب کاربری وارد کنید."
                  : "برای شروع یادگیری، حساب کاربری خود را بسازید."}
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="space-y-2">
                  <label
                    htmlFor="fullname"
                    className="block text-on-surface text-sm font-medium ms-1"
                  >
                    نام و نام خانوادگی
                  </label>
                  <div className="relative group">
                    <input
                      id="fullname"
                      name="fullname"
                      type="text"
                      required
                      placeholder="نام خود را وارد کنید"
                      className="auth-input auth-input--icon-start"
                    />
                    <Icon
                      name="person"
                      className="auth-input-icon auth-input-icon--start"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-on-surface text-sm font-medium ms-1"
                >
                  ایمیل
                </label>
                <div className="relative group">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="example@mail.com"
                    className="auth-input auth-input--icon-start"
                  />
                  <Icon
                    name="alternate_email"
                    className="auth-input-icon auth-input-icon--start"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  {isLogin && (
                    <Link
                      href="#"
                      className="text-primary text-xs hover:underline"
                    >
                      فراموشی رمز عبور؟
                    </Link>
                  )}
                  <label
                    htmlFor="password"
                    className="block text-on-surface text-sm font-medium"
                  >
                    رمز عبور
                  </label>
                </div>
                <div className="relative group">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    className="auth-input auth-input--icon-end"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="auth-input-icon auth-input-icon--end cursor-pointer"
                    aria-label="نمایش رمز عبور"
                  >
                    <Icon name={showPassword ? "visibility_off" : "visibility"} />
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center justify-end gap-2 px-1">
                  <span className="text-on-surface-variant text-sm">
                    مرا به خاطر بسپار
                  </span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-4 rounded-lg text-xl font-semibold hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all duration-200 flex justify-center items-center gap-2"
              >
                <span>{isLogin ? "ورود" : "ثبت‌نام"}</span>
                <Icon name={isLogin ? "login" : "person_add"} />
              </button>
            </form>

            <div className="mt-12 text-center">
              <p className="text-on-surface-variant text-base">
                {isLogin ? "حساب کاربری ندارید؟ " : "قبلاً ثبت‌نام کرده‌اید؟ "}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-primary text-xl font-semibold ms-1 hover:underline underline-offset-4 cursor-pointer"
                >
                  {isLogin ? "ثبت‌نام کنید" : "وارد شوید"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface" />}>
      <AuthPageContent />
    </Suspense>
  );
}
