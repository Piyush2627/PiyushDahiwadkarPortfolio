import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, type LucideProps } from "lucide-react";
import { cn } from "../utils/cn";

interface IconAnimationProps {
    className?: string;
    iconClassName?: string;
    fastIconClassName?: string;
    slowIconClassName?: string;
    StrockWidth?: number;
    icon?: React.ElementType<LucideProps>;
}

export const IconAnimation: React.FC<IconAnimationProps> = ({
    className = "",
    iconClassName = "",
    fastIconClassName = "",
    slowIconClassName = "",
    StrockWidth = 2,
    icon: Icon = Sparkles
}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={cn("relative flex cursor-pointer items-center justify-center transition-transform hover:scale-105", className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Local CSS for drawing animation mapping to any generic icon paths */}
            <style>
                {`
                .stroke-draw-fast path, .stroke-draw-fast line, .stroke-draw-fast polyline, .stroke-draw-fast rect, .stroke-draw-fast circle {
                    stroke-dasharray: 100 !important;
                    stroke-dashoffset: 100;
                    animation: drawPath 0.4s ease-in-out forwards;
                }
                .stroke-draw-slow path, .stroke-draw-slow line, .stroke-draw-slow polyline, .stroke-draw-slow rect, .stroke-draw-slow circle {
                    stroke-dasharray: 100 !important;
                    stroke-dashoffset: 100;
                    animation: drawPath 0.8s ease-in-out forwards;
                }
                @keyframes drawPath {
                    to { stroke-dashoffset: 0; }
                }
                `}
            </style>

            {/* Base Static Icon */}
            <Icon className={cn("absolute z-0 h-3/5 w-3/5 text-gray-800 dark:text-gray-200", iconClassName)} strokeWidth={StrockWidth} />

            {/* Hover Animations */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        {/* Fast overlay */}
                        <Icon className={cn("absolute z-10 h-3/5 w-3/5 text-blue-500 stroke-draw-fast", fastIconClassName)} strokeWidth={StrockWidth} />
                        {/* Slow overlay (Theme adaptive) */}
                        <Icon className={cn("absolute z-20 h-3/5 w-3/5 drop-shadow-md text-gray-900 dark:text-white stroke-draw-slow", slowIconClassName)} strokeWidth={StrockWidth} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default IconAnimation;
