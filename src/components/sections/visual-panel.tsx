import Image from "next/image";
import { cn } from "@/lib/utils";

export function VisualPanel({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("premium-card overflow-hidden rounded-lg p-3", className)}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={900}
        priority={priority}
        className="h-auto w-full rounded-md object-cover"
      />
    </div>
  );
}
