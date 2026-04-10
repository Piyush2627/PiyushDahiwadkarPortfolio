import { motion } from "framer-motion";
import { Sparkles, Code2, Paintbrush, Zap } from "lucide-react";

export function HeroTextAnimation() {
    return (
        <div className="flex flex-col select-none max-w-4xl px-4 py-12 font-sans ">
            {/* Status Pill */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-8 inline-flex items-center gap-3 rounded-[2rem] border-4 border-white bg-green-100 px-5 py-2.5 text-sm font-extrabold tracking-wide text-green-700 shadow-sm transition-transform hover:scale-[1.03] hover:-rotate-2 dark:border-gray-800 dark:bg-green-900/40 dark:text-green-300 w-max cursor-pointer"
            >
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Available for new opportunities
            </motion.div>

            {/* Headline */}
            <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                className="text-6xl font-black leading-[1.1] tracking-tight text-gray-800 drop-shadow-sm md:text-[6.5rem] lg:text-[8rem] dark:text-gray-100"
            >
                <span className="inline-block mt-2 md:mt-4 px-8 py-3 rounded-[2.5rem] bg-pink-100 border-4 border-white shadow-sm text-pink-500 -rotate-2 hover:rotate-1 hover:scale-[1.02] transition-all duration-300 dark:border-gray-800 dark:bg-pink-900/30 dark:text-pink-400">
                    Developer
                </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                className="mt-10 max-w-2xl text-xl font-medium leading-relaxed text-gray-500 md:text-2xl dark:text-gray-400"
            >
                Hey, I'm <span className="inline-block text-gray-700 font-extrabold bg-yellow-100 px-3 py-1 rounded-[1rem] border-[3px] border-white shadow-sm rotate-1 dark:border-gray-800 dark:bg-yellow-900/40 dark:text-yellow-100">Piyush Dahiwadkar</span>.
                I forge highly interactive, ultra-responsive web architectures blurring the lines between art and engineering.
            </motion.p>

            {/* Tech Stack Pills */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                className="mt-12 flex flex-wrap gap-4"
            >
                {[
                    { name: "React.js", bg: "bg-blue-100 dark:bg-blue-900/40", border: "border-white dark:border-gray-800", text: "text-blue-600 dark:text-blue-300", Icon: Code2 },
                    { name: "TypeScript", bg: "bg-indigo-100 dark:bg-indigo-900/40", border: "border-white dark:border-gray-800", text: "text-indigo-600 dark:text-indigo-300", Icon: Zap },
                    { name: "Tailwind CSS", bg: "bg-teal-100 dark:bg-teal-900/40", border: "border-white dark:border-gray-800", text: "text-teal-600 dark:text-teal-300", Icon: Paintbrush },
                    { name: "Framer Motion", bg: "bg-purple-100 dark:bg-purple-900/40", border: "border-white dark:border-gray-800", text: "text-purple-600 dark:text-purple-300", Icon: Sparkles }
                ].map((tech, i) => (
                    <span
                        key={tech.name}
                        className={`group flex items-center gap-2.5 rounded-[1.5rem] border-4 ${tech.border} ${tech.bg} ${tech.text} px-6 py-3 text-sm font-extrabold tracking-wide shadow-sm hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-default ${i % 2 === 0 ? 'rotate-2 hover:rotate-0' : '-rotate-2 hover:rotate-0'}`}
                    >
                        <tech.Icon className="w-5 h-5 stroke-[2.5] group-hover:animate-pulse" />
                        {tech.name}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
