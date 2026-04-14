"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

export default function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide transition-colors rounded-full overflow-hidden";
  
  const variants = {
    primary: "bg-teal-mint text-cream hover:bg-teal-mint/90 shadow-[0_4px_14px_0_rgba(62,107,93,0.39)] hover:shadow-[0_6px_20px_rgba(62,107,93,0.23)]",
    secondary: "bg-white/10 backdrop-blur-md border border-white/20 text-cream hover:bg-white/20",
    outline: "border-2 border-teal-deep text-teal-deep hover:bg-teal-deep hover:text-cream font-bold",
  };


  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
