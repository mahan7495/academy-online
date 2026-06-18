import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { mainSiteLinks } from "@/lib/site-nav";
import { user } from "@/lib/mock-data";

type DashboardHeaderProps = {
  title?: string;
};

export function DashboardHeader({ title = "آکادمی آنلاین" }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md shadow-sm border-b border-surface-container-high">
      <div className="px-margin-mobile md:px-margin-desktop h-16 flex justify-between items-center w-full">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="text-xl font-extrabold text-primary tracking-tight hover:opacity-80 transition-opacity shrink-0"
          >
            {title}
          </Link>
          <Link
            href="/"
            className="hidden md:inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors border border-outline-variant rounded-lg px-3 py-1.5 shrink-0"
          >
            <Icon name="arrow_forward" size={18} />
            بازگشت به سایت
          </Link>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="relative">
            <Icon name="notifications" />
            <span className="absolute top-1 start-1 w-2 h-2 bg-error rounded-full" />
          </div>
          <div className="hidden sm:block h-8 w-px bg-outline-variant mx-2" />
          <span className="hidden sm:inline text-base text-on-surface font-medium">
            خوش آمدید، {user.firstName} عزیز!
          </span>
        </div>
      </div>

      <nav className="lg:hidden border-t border-outline-variant/60 px-margin-mobile py-2 flex gap-2 overflow-x-auto">
        {mainSiteLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-on-surface-variant hover:text-primary bg-surface-container-low px-3 py-2 rounded-lg transition-colors shrink-0"
          >
            <Icon name={link.icon} size={16} />
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
