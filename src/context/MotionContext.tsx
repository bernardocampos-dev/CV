"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MotionContextValue {
  motionEnabled: boolean;
  systemReducedMotion: boolean;
  toggleMotion: () => void;
  cursorLabel: string | null;
  setCursorLabel: (label: string | null) => void;
}

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: true,
  systemReducedMotion: false,
  toggleMotion: () => {},
  cursorLabel: null,
  setCursorLabel: () => {},
});

const STORAGE_KEY = "bc-portfolio-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [userOverride, setUserOverride] = useState<boolean | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReducedMotion(mq.matches);

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "on") setUserOverride(true);
    if (saved === "off") setUserOverride(false);

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemReducedMotion(event.matches);
    };

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const motionEnabled =
    userOverride !== null ? userOverride : !systemReducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    if (motionEnabled) {
      root.classList.remove("motion-off");
    } else {
      root.classList.add("motion-off");
    }

    ScrollTrigger.refresh();
  }, [motionEnabled]);

  // Lenis inertial smooth scrolling ONLY on desktop fine-pointer when motion is enabled
  useEffect(() => {
    if (!motionEnabled) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, [motionEnabled]);

  const toggleMotion = useCallback(() => {
    setUserOverride((prev) => {
      const current = prev !== null ? prev : !systemReducedMotion;
      const next = !current;
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      return next;
    });
  }, [systemReducedMotion]);

  const value = useMemo(
    () => ({
      motionEnabled,
      systemReducedMotion,
      toggleMotion,
      cursorLabel,
      setCursorLabel,
    }),
    [motionEnabled, systemReducedMotion, toggleMotion, cursorLabel]
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
