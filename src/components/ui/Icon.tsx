import { cn } from "@/lib/utils";

type IconProps = {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
};

export function Icon({ name, className, filled = false, size }: IconProps) {
  return (
    <span
      className={cn(
        "material-symbols-outlined",
        filled && "material-symbols-filled",
        className,
      )}
      style={size ? { fontSize: size } : undefined}
    >
      {name}
    </span>
  );
}
