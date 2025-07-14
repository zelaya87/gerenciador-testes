import React from "react";
import { cn } from "@/lib/utils";

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function ScrollArea({ className, ...props }: ScrollAreaProps) {
  return (
    <div
      className={cn("overflow-auto rounded-md border", className)}
      {...props}
    />
  );
}
