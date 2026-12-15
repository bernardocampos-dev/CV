"use client";

import React from "react";
import Link, { type LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { useMotion } from "@/context/MotionContext";

interface TransitionLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>,
    LinkProps {
  children: React.ReactNode;
  cursorHint?: string;
}

export function TransitionLink({
  href,
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
  cursorHint,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter();
  const { motionEnabled, setCursorLabel } = useMotion();

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (cursorHint) setCursorLabel(cursorHint);
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (cursorHint) setCursorLabel(null);
    onMouseLeave?.(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (cursorHint) setCursorLabel(null);
    if (e.defaultPrevented) return;

    // Preserve native browser behavior for modified clicks / new tabs / hash links on same page
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === "_blank"
    ) {
      return;
    }

    const hrefString = typeof href === "string" ? href : href.pathname ?? "";
    if (hrefString.startsWith("#") || hrefString.startsWith("/#")) {
      return;
    }

    const doc = document as Document & {
      startViewTransition?: (cb: () => void | Promise<void>) => {
        finished: Promise<void>;
      };
    };

    if (!motionEnabled || typeof doc.startViewTransition !== "function") {
      return;
    }

    e.preventDefault();
    const transition = doc.startViewTransition(() => {
      router.push(hrefString);
    });

    // Mandatory accessibility focus management after View Transition resolves
    transition.finished.finally(() => {
      window.requestAnimationFrame(() => {
        const heading =
          document.getElementById("page-primary-heading") ??
          document.querySelector("main h1");
        if (heading instanceof HTMLElement) {
          if (!heading.hasAttribute("tabindex")) {
            heading.setAttribute("tabindex", "-1");
          }
          heading.focus({ preventScroll: true });
        }
      });
    });
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </Link>
  );
}
