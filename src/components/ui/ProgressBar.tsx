import { cn } from "@/lib/utils";

type ProgressBarProps = {
  value: number;
  className?: string;
};

export function ProgressBar({ value, className }: ProgressBarProps) {
  return (
    <div
      className={cn(
        "w-full bg-surface-container h-2 rounded-full relative overflow-hidden",
        className,
      )}
    >
      <div
        className="h-full bg-primary absolute start-0 rounded-full transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
