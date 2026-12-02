import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, dark = false, align = "left" }: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("eyebrow", align === "center" && "justify-center", dark ? "text-on-dark-muted" : "text-electric")}>
        <span className="eyebrow-dot" />{eyebrow}
      </p>
      <h2 className="display-title mt-6 text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
      {description && <p className={cn("mt-6 max-w-2xl text-base leading-8", align === "center" && "mx-auto", dark ? "text-on-dark-muted" : "text-muted-foreground")}>{description}</p>}
    </div>
  );
}
