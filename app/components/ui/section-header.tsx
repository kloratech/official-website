import React from "react";
import { cn } from "@/lib/utils";

export const SectionHeader: React.FC<{ title: string; description?: string; className?: string; soft?: string }> = ({ title, description, className, soft = "text-muted" }) => (
  <div className={cn("max-w-3xl", className)}>
    <h2 className="h-section">{title}</h2>
    {description && <p className={cn("mt-4 max-w-xl text-lg leading-relaxed", soft)}>{description}</p>}
  </div>
);
