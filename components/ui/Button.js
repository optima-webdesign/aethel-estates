// File: components/ui/Button.js
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export default function Button({
  children,
  href,
  variant = "primary", // primary (gold), secondary (outline)
  className,
  icon: Icon,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 ease-in-out focus:outline-none focus:ring-1 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-dark-900";

  const variants = {
    primary: "bg-gold-500 text-dark-900 hover:bg-white",
    secondary:
      "border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-dark-900",
  };

  const content = (
    <>
      {children}
      {Icon && <Icon className="text-base" />}
    </>
  );

  // Motion animation parameters for hover micro-interaction
  const animationProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
  };

  if (href) {
    return (
      <motion.div {...animationProps} className={cn("inline-block", className)}>
        <Link
          href={href}
          className={cn(baseClasses, variants[variant])}
          {...props}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...animationProps}
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    >
      {content}
    </motion.button>
  );
}