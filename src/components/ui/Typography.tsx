import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
  as?: React.ElementType;
}

export function Heading1({ children, className, as: Component = "h1" }: TypographyProps) {
  return React.createElement(
    Component,
    { className: cn("font-teko text-6xl md:text-8xl lg:text-[10rem] tracking-tight leading-[0.8] text-balance drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]", className) },
    children
  );
}

export function Heading2({ children, className, as: Component = "h2" }: TypographyProps) {
  return React.createElement(
    Component,
    { className: cn("font-teko text-4xl md:text-5xl lg:text-7xl tracking-tight leading-none text-balance", className) },
    children
  );
}

export function Heading3({ children, className, as: Component = "h3" }: TypographyProps) {
  return React.createElement(
    Component,
    { className: cn("font-orbitron font-black text-xl md:text-2xl lg:text-3xl uppercase tracking-widest text-balance", className) },
    children
  );
}



export function BodyText({ children, className, as: Component = "p" }: TypographyProps) {
  return React.createElement(
    Component,
    { className: cn("font-sans text-lg md:text-xl leading-relaxed text-foreground/80 text-balance", className) },
    children
  );
}
