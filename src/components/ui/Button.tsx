"use client";
import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "dark" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: ButtonProps) {
  const base =
    "btn-fill inline-flex items-center justify-center font-bold rounded-full cursor-pointer";

  const variants = {
    // Sky-blue border → fills sky-blue → text goes black
    primary: "btn-fill-primary",
    // White border → fills white → text goes black
    secondary: "btn-fill-secondary",
    // Same as primary (outline on dark bg)
    outline: "btn-fill-primary",
    // Black border → fills black → text goes white (for light bg sections)
    dark: "btn-fill-dark",
    ghost: "text-white/70 hover:text-white transition-colors duration-200",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs tracking-wide",
    md: "px-6 py-3 text-sm tracking-wide",
    lg: "px-8 py-4 text-base tracking-wide",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = {
    whileTap: { scale: 0.97 },
    transition: { duration: 0.1 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          <span>{children}</span>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button {...motionProps} onClick={onClick} className={classes}>
      <span>{children}</span>
    </motion.button>
  );
}
