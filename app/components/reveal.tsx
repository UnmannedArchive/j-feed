"use client";

import type { ReactNode } from "react";
import { useInView } from "@/lib/hooks";

type Props = {
  children: ReactNode;
  /** Delay in milliseconds */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
  id?: string;
};

export function Reveal({ children, delay = 0, as: Tag = "div", className = "", id }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      id={id}
      ref={ref as never}
      className={`reveal ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}
