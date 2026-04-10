import { useRef, useEffect } from "react";
import type { ReactNode } from "react";
import { useGesture } from "@use-gesture/react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface InfiniteCanvasProps {
    children: ReactNode;
    mode: "drag" | "draw";
    x: MotionValue<number>;
    y: MotionValue<number>;
    scale: MotionValue<number>;
}

export function InfiniteCanvas({
    children,
    mode,
    x,
    y,
    scale,
}: InfiniteCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const bgSize = useTransform(scale, (s) => `${32 * s}px ${32 * s}px`);
    const isZooming = useRef(false);

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === "z") isZooming.current = true;
        };
        const up = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === "z") isZooming.current = false;
        };
        window.addEventListener("keydown", down);
        window.addEventListener("keyup", up);
        return () => {
            window.removeEventListener("keydown", down);
            window.removeEventListener("keyup", up);
        };
    }, []);

    useGesture(
        {
            onDrag: ({ offset: [dx, dy] }) => {
                if (mode === "draw") return;
                x.set(dx);
                y.set(dy);
            },
            onWheel: ({ event, delta: [dx, dy] }) => {
                event.preventDefault();
                if (mode === "draw") return;

                const e = event as WheelEvent;
                if (e.ctrlKey || e.metaKey || isZooming.current) {
                    const newScale = Math.max(0.1, Math.min(5, scale.get() - dy * 0.01));
                    scale.set(newScale);
                    return;
                }
                x.set(x.get() - dx);
                y.set(y.get() - dy);
            },
        },
        {
            target: containerRef,
            eventOptions: { passive: false },
            drag: {
                from: () => [x.get(), y.get()],
                filterTaps: true,
            },
        },
    );

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const preventDefault = (e: Event) => {
            e.preventDefault();
        };
        // Prevent default touch moves to stop pull-to-refresh and native scroll
        el.addEventListener("touchmove", preventDefault, { passive: false });
        return () => el.removeEventListener("touchmove", preventDefault);
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative h-full w-full touch-none overflow-hidden select-none"
            style={{
                cursor: mode === "draw" ? "crosshair" : "grab",
            }}
        >
            <motion.div
                className="pointer-events-none absolute inset-0 bg-[#f8f9fa] bg-[radial-gradient(#e9ecef_1.5px,transparent_1.5px)] bg-[length:32px_32px] dark:bg-[#121212] dark:bg-[radial-gradient(#2b2b2b_1.5px,transparent_1.5px)]"
                style={{
                    backgroundPositionX: x,
                    backgroundPositionY: y,
                    backgroundSize: bgSize,
                }}
            />
            <motion.div
                className="absolute inset-0 h-full w-full transform-gpu"
                style={{ x, y, scale, transformOrigin: "0 0" }}
            >
                {children}
            </motion.div>
        </div>
    );
}
