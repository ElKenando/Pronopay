"use client";

import * as React from "react";

interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

const Separator = React.forwardRef<HTMLHRElement, SeparatorProps>(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
    const orientationStyles = orientation === "horizontal" ? "w-full h-[1px]" : "h-full w-[1px]";
    return (
      <hr
        ref={ref}
        className={[
          "bg-border",
          orientationStyles,
          className,
          decorative ? "opacity-50" : "",
        ].join(" ")}
        {...props}
      />
    );
  }
);
Separator.displayName = "Separator";

export { Separator };
