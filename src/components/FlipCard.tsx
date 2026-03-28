import { useState } from 'react';
import { motion } from 'framer-motion';

interface FlipCardProps {
    frontContent: React.ReactNode;
    backContent: React.ReactNode;
    /** Standard classes for tailwind sizes, e.g., 'w-64 h-80' */
    className?: string;
    /** Card flip direction: horizontal or vertical */
    direction?: 'horizontal' | 'vertical';
}

export function FlipCard({ 
    frontContent, 
    backContent, 
    className = "w-72 h-96",
    direction = 'horizontal' 
}: FlipCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    // Determines which axis to flip on
    const axis = direction === 'horizontal' ? 'rotateY' : 'rotateX';

    return (
        <div 
            className={`relative group cursor-pointer ${className}`}
            style={{ perspective: 1200 }} // Gives depth to the 3D flip
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <motion.div
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
                initial={false}
                animate={{ [axis]: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
            >
                {/* Front Side */}
                <div 
                    className="absolute inset-0 w-full h-full border border-gray-100 rounded-3xl shadow-xl overflow-hidden bg-white"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    {frontContent}
                </div>

                {/* Back Side */}
                <div 
                    className="absolute inset-0 w-full h-full border border-gray-100 rounded-3xl shadow-xl overflow-hidden bg-white"
                    style={{ 
                        backfaceVisibility: 'hidden', 
                        transform: direction === 'horizontal' ? 'rotateY(180deg)' : 'rotateX(180deg)' 
                    }}
                >
                    {backContent}
                </div>
            </motion.div>
        </div>
    );
}
