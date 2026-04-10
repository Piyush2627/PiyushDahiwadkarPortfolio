import { motion } from "framer-motion";
import { Server, Users, Zap, Layout, Bot } from "lucide-react";

export function TechPhilosophy() {
    const philosophies = [
        { text: "Scalable by design", icon: Server },
        { text: "Maintainable for teams", icon: Users },
        { text: "Optimized for performance", icon: Zap },
        { text: "Focused on user experience", icon: Layout },
        { text: "Enhanced with intelligent automation", icon: Bot },
    ];

    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.18, ease: "easeInOut" }}
            className="w-[420px] rounded-[2.5rem] bg-pink-100 border-4 border-white shadow-sm hover:shadow-md p-8 dark:bg-pink-900/40 dark:border-gray-700"
        >
            <div className="mb-6 inline-flex rounded-full bg-white/60 px-4 py-1.5 text-xs font-extrabold tracking-widest text-pink-600 shadow-sm dark:bg-gray-800/60 dark:text-pink-300">
                TECH PHILOSOPHY
            </div>

            <p className="mb-6 text-gray-800 dark:text-gray-200 font-bold text-lg">
                I believe in building software that is:
            </p>

            <ul className="mb-8 space-y-4">
                {philosophies.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4 text-gray-700 dark:text-gray-100 font-medium"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-pink-500 shadow-sm dark:bg-gray-800 dark:text-pink-400">
                                <Icon size={20} strokeWidth={2.5} />
                            </div>
                            {item.text}
                        </motion.li>
                    );
                })}
            </ul>

            <div className="rounded-[1.5rem] bg-white/50 p-5 text-sm font-semibold text-gray-700 shadow-sm dark:bg-gray-800/50 dark:text-gray-300">
                <span className="text-pink-500 dark:text-pink-400 mr-2 text-xl leading-none font-serif">"</span>
                Clean code and thoughtful architecture matter more than quick hacks
                <span className="text-pink-500 dark:text-pink-400 ml-1 text-xl leading-none font-serif">"</span>
            </div>
        </motion.div>
    );
}
