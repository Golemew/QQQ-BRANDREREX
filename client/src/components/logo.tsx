import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="w-10 h-10 bg-black border border-border flex items-center justify-center rounded-sm">
        <span className="font-display text-2xl font-black text-white leading-none">B</span>
      </div>
      <span className="font-display text-xl font-bold tracking-tight hidden sm:block">
        Branderex
      </span>
    </div>
  );
}
