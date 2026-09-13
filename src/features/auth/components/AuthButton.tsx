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

  // Brasa, não dourado: entrar e criar conta são ações, e a ação do produto
  // tem uma cor só. O dourado ficou para o que se ganha.
  return (
    <motion.button
      type="submit"
      disabled={isDisabled}
      whileTap={{ scale: isDisabled ? 1 : 0.98 }}
      className={`btn btn-primario w-full min-h-14 ${className ?? ""}`}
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
