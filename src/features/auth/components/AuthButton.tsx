"use client";

import { useFormStatus } from "react-dom";
import { motion } from "framer-motion";
import type { ButtonHTMLAttributes } from "react";

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
>;

interface Props extends NativeButtonProps {
  loadingLabel?: string;
}

// Botão de submit que sabe se o Server Action pai está pendente
// (useFormStatus) — não precisa de estado próprio de loading.
export function AuthButton({ children, loadingLabel, disabled, className, ...rest }: Props) {
  const { pending } = useFormStatus();
  const isDisabled = disabled || pending;

  return (
    <motion.button
      type="submit"
      disabled={isDisabled}
      whileTap={{ scale: isDisabled ? 1 : 0.98 }}
      whileHover={{ scale: isDisabled ? 1 : 1.01 }}
      className={[
        "w-full py-4 rounded-superficie font-bold text-sm tracking-[0.08em] uppercase transition-colors duration-200",
        "flex items-center justify-center gap-2",
        isDisabled
          ? "bg-aco/20 text-aco cursor-not-allowed"
          : "bg-dourado text-fundo hover:bg-dourado-hover active:bg-dourado-ativo",
        className ?? "",
      ].join(" ")}
      {...rest}
    >
      {pending && (
        <span
          className="h-4 w-4 rounded-full border-2 border-fundo/40 border-t-fundo animate-spin"
          aria-hidden="true"
        />
      )}
      {pending && loadingLabel ? loadingLabel : children}
    </motion.button>
  );
}
