import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  recommendedSize?: string;
  aspect?: string; // e.g. "16/9"
  rounded?: boolean;
  className?: string;
  overlay?: boolean;
}

export default function ImagePlaceholder({
  label,
  recommendedSize = "1920 × 1080 px",
  aspect = "16/9",
  rounded = true,
  className = "",
  overlay = false,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${
        rounded ? "rounded-[var(--radius)]" : ""
      } bg-muted/40 border border-border ${className}`}
      style={{ aspectRatio: aspect }}
      aria-label={`${label} placeholder`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <ImageIcon
          className="text-muted-foreground mb-4"
          size={40}
          strokeWidth={1.25}
        />
        <p className="text-[1.6rem] md:text-[1.8rem] font-medium text-foreground/80 leading-tight">
          {label}
        </p>
        <p className="text-[1.2rem] md:text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mt-3">
          Recommended size
        </p>
        <p className="text-[1.3rem] md:text-[1.4rem] text-muted-foreground">
          {recommendedSize}
        </p>
      </div>
      {overlay && <div className="absolute inset-0 bg-black/50" />}
    </div>
  );
}
