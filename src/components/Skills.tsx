import { motion } from "framer-motion";
import { Monitor, Server, Cloud, Bot, Database, Wrench } from "lucide-react";

const skillsData = [
    {
        category: "Frontend",
        icon: Monitor,
        items: [
            "React / Next.js (App Router, Server Components)",
            "TypeScript",
            "Tailwind CSS / ShadCN UI",
        ],
        color: "text-blue-500",
    },
    {
        category: "Backend",
        icon: Server,
        items: [
            "Node.js / FastAPI",
            "REST APIs + GraphQL",
            "Authentication (JWT, OAuth, RBAC)",
        ],
        color: "text-green-500",
    },
    {
        category: "Cloud & DevOps",
        icon: Cloud,
        items: [
            "GitHub",
            "Docker",
            "CI/CD pipelines",
            "Infrastructure as Code (Terraform)",
        ],
        color: "text-cyan-500",
    },
    {
        category: "AI & Modern Tech (GAME CHANGER)",
        icon: Bot,
        items: [
            "OpenAI APIs / LLM integration",
            "AI-powered applications",
        ],
        color: "text-purple-500",
    },
    {
        category: "Databases",
        icon: Database,
        items: [
            "MongoDB",
            "Database design & optimization",
        ],
        color: "text-yellow-600",
    },
    {
        category: "Tools & Workflow",
        icon: Wrench,
        items: [
            "Git & GitHub",
            "VS Code / Neovim",
            "Postman / Insomnia",
        ],
        color: "text-orange-500",
    },
];

export function Skills() {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.18, ease: "easeInOut" }}
            className="w-[850px] rounded-[2.5rem] bg-[#E6DDF7] border-4 border-white shadow-sm hover:shadow-md p-8 dark:bg-purple-900/30 dark:border-gray-700"
        >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/60 px-5 py-2 text-sm font-extrabold tracking-widest text-purple-600 shadow-sm dark:bg-gray-800/80 dark:text-purple-300">
                <span className="text-xl">🧠</span> SKILLS
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillsData.map((section, idx) => {
                    const Icon = section.icon;
                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex flex-col gap-3 rounded-[1.5rem] bg-white/50 p-6 shadow-sm dark:bg-gray-800/50"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm dark:bg-gray-700 ${section.color}`}>
                                    <Icon size={18} strokeWidth={2.5} />
                                </div>
                                <h3 className="font-bold text-gray-800 dark:text-gray-100">
                                    {section.category}
                                </h3>
                            </div>
                            <ul className="flex flex-col gap-2 pl-2">
                                {section.items.map((item, itemIdx) => (
                                    <li key={itemIdx} className="flex items-start gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400 dark:bg-purple-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
