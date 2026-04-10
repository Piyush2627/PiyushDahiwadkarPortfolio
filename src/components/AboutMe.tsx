import { motion } from "framer-motion"; import { Lightbulb, Rocket, BrainCircuit, Coffee } from "lucide-react";
export function AboutMe() {
    return (
        <div className="mx-auto max-w-5xl px-4 py-20 font-sans">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative rounded-[3rem] border-[6px] border-white bg-[#fff8f2] px-6 py-12 shadow-sm md:px-16 md:py-20 dark:border-gray-800 dark:bg-transparent dark:border-0"
            >
                {/* Section Title Sticker */}
                <div className="absolute -top-6 left-8 md:left-16 inline-flex rotate-[-2deg] items-center gap-2 rounded-full border-4 border-white bg-purple-100 px-6 py-2.5 text-sm font-extrabold tracking-widest text-purple-600 shadow-sm transition-transform hover:rotate-1 hover:scale-105 dark:border-gray-700 dark:bg-purple-900/60 dark:text-purple-300">
                    <span className="text-xl">✨</span> ABOUT ME
                </div>

                <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
                    {/* Left Column: Big Impact Statement */}
                    <div className="flex flex-col">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-4xl font-black leading-[1.15] tracking-tight text-gray-800 md:text-5xl lg:text-6xl dark:text-gray-100"
                        >
                            Engineering <br /> <span className="text-orange-500 drop-shadow-sm">precision</span> <br />
                            with <span className="text-indigo-500 drop-shadow-sm">product thinking.</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="mt-8 text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-400"
                        >
                            I don’t just build features, I build solutions that create <span className="font-extrabold text-gray-800 dark:text-gray-200 underline decoration-orange-300 decoration-wavy decoration-2 underline-offset-4 pointer-events-none">real impact</span>.
                        </motion.p>
                    </div>

                    {/* Right Column: Feature Cards for Paragraphs */}
                    <div className="flex flex-col gap-5">
                        <FeatureCard
                            icon={Lightbulb}
                            color="bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-400"
                            text="I turn complex ideas into clean, scalable, and user-friendly products."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={Rocket}
                            color="bg-pink-100 text-pink-600 dark:bg-pink-900/50 dark:text-pink-400"
                            text="I specialize in modern web apps with a focus on performance, scalability, and amazing developer experience."
                            delay={0.3}
                        />
                        <FeatureCard
                            icon={BrainCircuit}
                            color="bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400"
                            text="Currently exploring AI-integrated applications, cloud infrastructure, and developer tooling."
                            delay={0.4}
                        />
                        <FeatureCard
                            icon={Coffee}
                            color="bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400"
                            text="When I’m not coding, I’m optimizing workflows or building side projects that push my limits."
                            delay={0.5}
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

function FeatureCard({ icon: Icon, color, text, delay }: { icon: any, color: string, text: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="group flex flex-col sm:flex-row items-start gap-4 rounded-[2rem] border-[3px] border-white bg-white/70 p-5 shadow-sm backdrop-blur-sm transition-all dark:border-gray-700/50 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800 cursor-default"
        >
            <div className={`shrink-0 rounded-[1.2rem] p-3 transition-transform group-hover:scale-110 group-hover:rotate-3 ${color}`}>
                <Icon className="h-6 w-6 stroke-[2.5]" />
            </div>
            <p className="pt-1 text-[1.05rem] font-semibold leading-relaxed text-gray-600 dark:text-gray-300">
                {text}
            </p>
        </motion.div>
    );
}
