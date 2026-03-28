import type { ReactNode } from 'react';
import { motion, useMotionValue } from 'framer-motion';

interface NodeProps {
    children: ReactNode;
    initialX?: number;
    initialY?: number;

    className?: string;
    zIndex?: number;
}

export function Node({ children, initialX = 0, initialY = 0, className = '', zIndex = 1 }: NodeProps) {
    const x = useMotionValue(initialX);
    const y = useMotionValue(initialY);

    return (
        <motion.div
            style={{ x, y, position: 'absolute', zIndex }}
            className={`select-none ${className}`}
        >
            {children}
        </motion.div>
    );
}
