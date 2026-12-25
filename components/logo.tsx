import Link from "next/link";
import { cn } from "@/lib/site";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      width="42"
      height="42"
      role="img"
      aria-label="NyelipGuide"
    >
      <rect width="48" height="48" rx="13" fill="#C8F24A" />
      <path
        d="M8 35 19 12h10L40 35H30.5l-1.6-4h-9.8l-1.4 4H8Z"
        fill="#10140F"
      />
      <path d="M24 21.4 26.4 28h-4.8L24 21.4Z" fill="#F5D04B" />
      <path d="M31 11h5v5h-5z" fill="#F25A2B" />
    </svg>
  );
}

export function Wordmark({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="NyelipGuide — beranda"
      className={cn("wordmark", className)}
    >
      <LogoMark />
      {!compact && (
        <span className="wordmark-text">
          <strong>NYELIP</strong>
          <span>GUIDE</span>
        </span>
      )}
    </Link>
  );
}
