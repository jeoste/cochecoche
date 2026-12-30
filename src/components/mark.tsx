import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn(className)}
      aria-hidden
      focusable="false"
    >
      <image href="/favicon.svg" width="64" height="64" />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark className={markClassName ?? "size-[1.15em] shrink-0"} />
      <span className="font-heading leading-none">CocheCoche</span>
    </span>
  );
}
