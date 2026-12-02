import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/next-web-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="NEXT WEB home" className={cn("inline-flex shrink-0 items-center", className)}>
      <img src={logoAsset.url} alt="NEXT WEB" className="h-10 w-44 object-contain object-left" width="176" height="40" />
    </Link>
  );
}
