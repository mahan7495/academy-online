"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AvatarImage } from "@/components/ui/AvatarImage";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { mainSiteLinks } from "@/lib/site-nav";
import { user } from "@/lib/mock-data";

const navItems = [
  {
    href: "/dashboard",
    icon: "dashboard",
    label: "پیشخوان",
    isActive: (pathname: string) => pathname === "/dashboard",
  },
  {
    href: "/dashboard/courses",
    icon: "school",
    label: "دوره‌های من",
    isActive: (pathname: string) => pathname.startsWith("/dashboard/courses"),
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <aside className="fixed start-0 top-0 h-screen w-64 flex flex-col z-40 bg-surface-container-lowest border-e border-surface-container-high max-lg:hidden">
      <div className="p-6 flex flex-col items-center border-b border-surface-container">
        <div className="relative mb-4">
          <AvatarImage
            src={user.avatar}
            alt={user.name}
            size={80}
            className="border-2 border-primary shadow-sm"
          />
          <div className="absolute bottom-0 end-0 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
        </div>
        <h2 className="text-xl font-semibold text-on-surface mb-1 text-center">
          {user.name}
        </h2>
        <p className="text-xs text-on-surface-variant">{user.email}</p>
      </div>

      <nav className="flex-1 mt-6 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = item.isActive(pathname);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 w-full py-3 px-4 transition-all rounded-lg group",
                isActive
                  ? "text-primary bg-primary-fixed border-e-4 border-primary rounded-s-lg active-nav-glow"
                  : "text-on-surface-variant hover:bg-surface-container-high",
              )}
            >
              <Icon
                name={item.icon}
                className={cn(!isActive && "group-hover:text-primary")}
                filled={isActive}
              />
              <span
                className={cn("text-sm flex-1", isActive && "font-bold")}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-4 mt-4 border-t border-surface-container pt-4">
        <p className="px-4 mb-2 text-xs font-bold text-on-surface-variant">
          صفحات سایت
        </p>
        <div className="space-y-1">
          {mainSiteLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 w-full py-2.5 px-4 transition-all rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-primary group"
            >
              <Icon
                name={link.icon}
                size={20}
                className="group-hover:text-primary"
              />
              <span className="text-sm flex-1">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="p-4 mt-auto border-t border-surface-container">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 w-full py-3 px-4 text-error hover:bg-error-container/20 transition-all rounded-lg group"
        >
          <Icon name="logout" />
          <span className="text-sm flex-1">خروج</span>
        </button>
      </div>
    </aside>
  );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background text-on-surface antialiased overflow-x-hidden min-h-screen">
      <DashboardSidebar />
      <main className="lg:ms-64 min-h-screen">{children}</main>
    </div>
  );
}
