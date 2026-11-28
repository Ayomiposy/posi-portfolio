import { motion } from "motion/react";

type Props = {
  children: string;
  onClick?: () => void;
  className?: string;
};

const STAGGER = 0.02;

export function RollingText({ children, onClick, className }: Props) {
  const chars = children.split("");

  return (
    <motion.button
      className={className}
      onClick={onClick}
      aria-label={children}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      style={{ cursor: "pointer" }}
    >
      {chars.map((char, i) => {
        const display = char === " " ? "\u00A0" : char;
        const transition = {
          duration: 0.3,
          ease: "easeOut",
          delay: i * STAGGER,
        } as const;

        return (
          <span
            key={i}
            aria-hidden
            style={{
              display: "inline-block",
              position: "relative",
              overflow: "hidden",
              verticalAlign: "top",
            }}
          >
            {/* visible copy slides up and out */}
            <motion.span
              style={{ display: "block" }}
              variants={{ rest: { y: "0%" }, hover: { y: "-100%" } }}
              transition={transition}
            >
              {display}
            </motion.span>

            {/* second copy slides in from below */}
            <motion.span
              style={{
                display: "block",
                position: "absolute",
                top: 0,
                left: 0,
              }}
              variants={{ rest: { y: "100%" }, hover: { y: "0%" } }}
              transition={transition}
            >
              {display}
            </motion.span>
          </span>
        );
      })}
    </motion.button>
  );
}
