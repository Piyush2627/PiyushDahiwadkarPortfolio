import { motion } from 'framer-motion';

export function HeroTextAnimation() {
    const title = "FRONTEND DEVELOPER";
    const subtitle = "PIYUSH DAHIWADKAR";

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08, delayChildren: 0.2 },
        },
    };

    const child = {
        hidden: {
            opacity: 0,
            y: 40,
            rotateX: -90,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                type: "spring" as const,
                damping: 15,
                stiffness: 200,
            },
        },
    };

    return (
        <div className="flex flex-col   select-none">
            <motion.h1
                className="text-6xl sm:text-[8rem] text-white text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-600 tracking-tighter flex flex-wrap justify-center  text-center leading-none drop-shadow-sm"
                variants={container}
                initial="hidden"
                animate="visible"
                style={{ perspective: 1000 }}
            >
                {Array.from(title).map((letter, index) => (
                    <motion.span
                        variants={child}
                        key={index}
                        className={letter === " " ? "w-6 sm:w-12" : "inline-block"}
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {letter}
                    </motion.span>
                ))}
            </motion.h1>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1, type: "spring", stiffness: 100 }}
                className="flex  gap-6 "
            >

                <h2 className="text-xl sm:text-3xl text-white font-bold tracking-[0.3em] uppercase">
                    {subtitle}
                </h2>

            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5, type: "spring" }}
                className="  py-2 rounded-lg    text-sm font-bold text-white tracking-widest uppercase "
            >
                Interactive Portfolio
            </motion.div>
        </div>
    );
}
