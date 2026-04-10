import { motion } from "framer-motion";
import { FolderGit2, CheckCircle2 } from "lucide-react";

export const projectsData = [
    {
        id: "ecowaste-main",
        title: "EcoWaste Platform",
        description: "An innovative, AI-driven e-waste management and recycling platform focused on minimizing environmental impact through smart tracking and sustainable practices.",
        highlights: [
            "Advanced smart tracking metrics",
            "Responsive and scalable architecture",
            "High-impact sustainability features"
        ],
        tech: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
        gridClass: "md:col-span-8",
        color: "bg-[#F8C8DC]", // Primary Pastel
    },
    {
        id: "pranivaa-oil",
        title: "Pranivaa (Oil Energy Platform)",
        description: "An enterprise-grade operational platform crafted for an oil company to streamline supply chain tracking and robust internal logistics.",
        highlights: [
            "Supply chain management",
            "Secure enterprise monitoring"
        ],
        tech: ["TypeScript", "React"],
        gridClass: "md:col-span-4",
        color: "bg-[#CDEEDC]", // Secondary Pastel
    },
    {
        id: "music-application",
        title: "Harmony Studio Music App",
        description: "A seamless streaming application providing rich audio experiences, custom playlist curation, and integrated real-time playback syncing.",
        highlights: [
            "High-fidelity audio streaming",
            "Real-time playback sync"
        ],
        tech: ["TypeScript", "React", "Node.js"],
        gridClass: "md:col-span-4",
        color: "bg-[#E6DDF7]", // Accent Pastel
    },
    {
        id: "neural-roots",
        title: "NeuralRoots",
        description: "A cutting-edge software company platform dedicated to crafting exceptional websites and highly tailored web applications.",
        highlights: [
            "Tailored corporate web portal",
            "Modern scalable architecture"
        ],
        tech: ["TypeScript", "React"],
        gridClass: "md:col-span-4",
        color: "bg-[#FFF0E6]", // Pastel Orange
    },
    {
        id: "social-dashboard",
        title: "Social Media Dashboard",
        description: "A comprehensive management dashboard web application built for seamless social media monitoring, metric tracking, and operational control.",
        highlights: [
            "Data visualization and metric tracking",
            "Interactive management portal"
        ],
        tech: ["TypeScript", "React"],
        gridClass: "md:col-span-4",
        color: "bg-[#E6F4FF]", // Pastel Blue
    }
];

export function ProjectsSection() {
    return (
        <motion.div
            className="flex flex-col gap-6 w-[350px] md:w-[1000px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.6,
                ease: "easeOut",
                type: "spring",
                bounce: 0.3,
            }}
        >
            <div className="flex items-center gap-4 mb-2 bg-[#FFF7F8]/80 dark:bg-gray-800/80 p-5 rounded-[2.5rem] border-4 border-white shadow-sm inline-flex self-start backdrop-blur-md">
                <FolderGit2 className="text-[#2F2F2F] dark:text-gray-100 w-8 h-8" />
                <h2 className="text-3xl font-semibold text-[#2F2F2F] dark:text-gray-100 font-sans tracking-tight pr-4">
                    Featured Projects
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">
                {projectsData.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.1,
                            ease: "easeOut",
                            type: "spring",
                            bounce: 0.3
                        }}

                        whileHover={{
                            scale: 1.03,
                            y: -4
                        }}
                        className={`
                            ${project.gridClass} ${project.color} 
                            dark:bg-opacity-10 dark:bg-gray-700/50 
                            p-8 rounded-[2.5rem] shadow-sm hover:shadow-md 
                            transition-all duration-300 ease-in-out cursor-pointer
                            border-4 border-white dark:border-gray-600/30
                            flex flex-col h-full
                        `}
                    >
                        <h3 className="text-2xl font-semibold text-[#2F2F2F] dark:text-gray-100 mb-3 font-sans tracking-tight">
                            {project.title}
                        </h3>
                        <p className="text-[#2F2F2F]/85 dark:text-gray-300 text-base leading-relaxed mb-6 font-sans flex-grow">
                            {project.description}
                        </p>

                        <div className="space-y-3 mb-6">
                            {project.highlights.map((highlight, i) => (
                                <div key={i} className="flex flex-row items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[#2F2F2F]/60 dark:text-gray-400 shrink-0" />
                                    <span className="text-sm text-[#2F2F2F]/90 dark:text-gray-200 font-sans leading-tight">
                                        {highlight}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-[#2F2F2F]/10 dark:border-gray-600/50">
                            {project.tech.map((tech, i) => (
                                <span
                                    key={i}
                                    className="px-4 py-1.5 bg-white/80 dark:bg-gray-800/80 rounded-[2.5rem] text-sm font-semibold text-[#2F2F2F]/90 dark:text-gray-200 backdrop-blur-sm shadow-sm border border-white/50"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
