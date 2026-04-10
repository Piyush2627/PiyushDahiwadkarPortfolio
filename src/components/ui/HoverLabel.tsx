import { type ReactNode, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HoverLabelProps {
    children: ReactNode;
    label: string;
    className?: string;
}

export function HoverLabel({ children, label, className = "" }: HoverLabelProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`relative inline-block ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{
                            duration: 0.18,
                            ease: "easeInOut",
                        }}
                        className="absolute left-1/2 bottom-full mb-4 -translate-x-1/2 pointer-events-none z-50"
                    >
                        <div
                            className="px-6 py-3  whitespace-nowrap flex items-center justify-center transition-all duration-300"
                            style={{
                                backgroundColor: "#FFF7F8", // Soft pastel background
                                color: "#2F2F2F", // Text color
                                borderRadius: "20px", // Rounded, friendly edges
                                boxShadow: "0 8px 24px rgba(0,0,0,0.06)", // Soft shadow
                                border: "1px solid #E6DDF7", // Subtle outline
                                fontFamily: "Inter, Nunito, sans-serif",
                                fontWeight: 600,
                                fontSize: "1rem",
                            }}
                        >
                            {label}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
