import { Icon } from "@/components/ui/Icon";

type DownloadCountBadgeProps = {
  count: number;
  className?: string;
};

export function DownloadCountBadge({ count, className }: DownloadCountBadgeProps) {
  return (
    <span
      className={
        className ??
        "inline-flex items-center gap-1 px-2 py-1 rounded-md bg-surface-container-high/95 backdrop-blur-sm border border-outline-variant/60 text-[10px] font-semibold text-on-surface-variant"
      }
    >
      <Icon name="download" size={13} className="text-primary shrink-0" />
      {count.toLocaleString("fa-IR")}
    </span>
  );
}
