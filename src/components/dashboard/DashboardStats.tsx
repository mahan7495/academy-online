import { Icon } from "@/components/ui/Icon";
import { user } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type DashboardStatsProps = {
  activeCourses: number;
};

export function DashboardStats({ activeCourses }: DashboardStatsProps) {
  const stats = [
    {
      icon: "menu_book",
      label: "دوره‌های فعال",
      value: activeCourses,
      color: "text-primary",
      bg: "bg-primary-fixed",
    },
    {
      icon: "check_circle",
      label: "تکمیل شده",
      value: user.stats.completedCourses,
      color: "text-secondary",
      bg: "bg-secondary-container",
      iconColor: "text-on-secondary-container",
    },
    {
      icon: "schedule",
      label: "ساعات یادگیری",
      value: user.stats.learningHours,
      color: "text-tertiary",
      bg: "bg-tertiary-fixed",
      iconColor: "text-on-tertiary-fixed-variant",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/30 rtl-shadow hover:shadow-lg transition-shadow duration-300 flex items-center justify-between"
        >
          <div className={cn("p-4 rounded-lg", stat.bg)}>
            <Icon
              name={stat.icon}
              className={cn("text-3xl", stat.iconColor ?? stat.color)}
            />
          </div>
          <div className="text-right">
            <p className="text-sm text-on-surface-variant">{stat.label}</p>
            <p className={cn("text-5xl font-bold", stat.color)}>
              {stat.value.toLocaleString("fa-IR")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
