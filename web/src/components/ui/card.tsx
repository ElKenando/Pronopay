"use client";

import * as React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={[
        "rounded-xl border border-border bg-card text-card-foreground shadow-sm",
        className,
      ].join(" ")}
      {...props}
    />
  );
});
Card.displayName = "Card";

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}
const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={["p-6 pt-0", className].join(" ")} {...props} />
));
CardContent.displayName = "CardContent";

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={["flex flex-col space-y-1.5 p-6", className].join(" ")} {...props} />
));
CardHeader.displayName = "CardHeader";

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={["text-2xl font-semibold leading-none tracking-tight", className].join(" ")}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}
const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(({ className, ...props }, ref) => (
  <p ref={ref} className={["text-sm text-muted-foreground", className].join(" ")} {...props} />
));
CardDescription.displayName = "CardDescription";

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={["flex items-center p-6 pt-0", className].join(" ")} {...props} />
));
CardFooter.displayName = "CardFooter";

export { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter };
