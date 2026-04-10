import { useEffect } from "react";
import { useMotionValue, motion } from "framer-motion";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { InfiniteCanvas } from "../components/InfiniteCanvas";
import { Node } from "../components/DraggableNode";
import { Pencil, ZoomIn, ZoomOut, Moon, Sun, FileCodeCorner } from "lucide-react";
import {
    IconBrandGithub,
    IconBrandLinkedin,
    IconBrandGmail,
    IconPhone,
} from "@tabler/icons-react";
import { FloatingDock } from "../components/ui/floating-dock";
import { HoverGif } from "../components/HoverGif";
import RightArrow from "../assets/Images/right_arrow.png";
import DevLaptop from "../assets/Images/dev_laptop_coding.png";
import DevCoffee from "../assets/Images/dev_coffee_book.png";
import DevServer from "../assets/Images/dev_server_keyboard.png";
import ResumePDF from "../assets/Docs/Piyush Dahiwadkar Resume.pdf";
import { HeroTextAnimation } from "../components/HeroTextAnimation";
import myGif from "../assets/Images/ezgif-7379c212f2e59c26.gif";
import myGif2 from "../assets/Images/ezgif.com-animated-gif-maker.gif";
import { useDarkMode } from "../hooks/useDarkMode";
import { IconAnimation } from "../components/IconAnimation";
import { AboutMe } from "../components/AboutMe";
import { ProjectsSection } from "../components/ProjectsSection";
import { HoverLabel } from "../components/ui/HoverLabel";
import { TechPhilosophy } from "../components/TechPhilosophy";
import { Skills } from "../components/Skills";
function Home() {
    const { isDarkMode, toggleTheme } = useDarkMode();
    useEffect(() => {
        toast("Drag canvas to pan", {
            id: "home-toast",
            duration: 4000,
        });
    }, []);

    // Global pan state
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const scale = useMotionValue(0.9);

    const handleZoom = (direction: "in" | "out") => {
        const current = scale.get();
        const step = 0.25;
        const newScale = direction === "in" ? current + step : current - step;
        scale.set(Math.max(0.25, Math.min(newScale, 3)));
    };

    return (
        <>
            <InfiniteCanvas mode="drag" x={x} y={y} scale={scale}>
                {/* --- Draggable Content Below --- */}

                {/* Hero Text */}
                <Node initialX={50} initialY={50} zIndex={5}>
                    <HeroTextAnimation />
                </Node>

                {/* Tech Philosophy */}
                <Node initialX={2150} initialY={900} zIndex={5}>
                    <TechPhilosophy />
                </Node>

                {/* About Me Section */}
                <Node initialX={40} initialY={650} zIndex={5}>
                    <AboutMe />
                </Node>

                {/* Skills Section */}
                <Node initialX={1450} initialY={50} zIndex={5}>
                    <Skills />
                </Node>

                {/* Projects Section */}
                <Node initialX={1100} initialY={850} zIndex={6}>
                    <ProjectsSection />
                </Node>



                {/* Animated GIF Hover Display */}
                <Node initialX={800} initialY={200} zIndex={8}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            type: "spring",
                            bounce: 0.4,
                        }}
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{
                                repeat: Infinity,
                                duration: 4,
                                ease: "easeInOut",
                                delay: 0.8,
                            }}
                            className="max-w-xs rotate-2 transform cursor-pointer transition-all duration-300 hover:rotate-0"
                        >
                            <HoverLabel label="Chai? ☕">
                                <HoverGif
                                    src={myGif}
                                    alt="Animated GIF"
                                    className="w-full rounded-2xl object-cover"
                                />
                            </HoverLabel>
                        </motion.div>
                    </motion.div>
                </Node>
                <Node initialX={700} initialY={1600} zIndex={8}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            type: "spring",
                            bounce: 0.4,
                        }}
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{
                                repeat: Infinity,
                                duration: 4,
                                ease: "easeInOut",
                                delay: 0.8,
                            }}
                            className="max-w-xs rotate-2 transform cursor-pointer transition-all duration-300 hover:rotate-0"
                        >
                            <HoverLabel label="Let's Create ☕">
                                <HoverGif
                                    src={myGif2}
                                    alt="Animated GIF"
                                    className="w-full rounded-2xl object-cover"
                                />
                            </HoverLabel>
                        </motion.div>
                    </motion.div>
                </Node>
                <Node initialX={1000} initialY={500} zIndex={8} className="">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            type: "spring",
                            bounce: 0.4,
                        }}
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{
                                repeat: Infinity,
                                duration: 4,
                                ease: "easeInOut",
                                delay: 0.8,
                            }}
                            className="max-w-xs rotate-2 transform cursor-pointer transition-all duration-300 hover:rotate-0"
                        >

                            <img
                                src={RightArrow}
                            />

                        </motion.div>
                    </motion.div>
                </Node>

                {/* Download CV Icon Animation Showcase */}
                <Node initialX={850} initialY={550} zIndex={10}>
                    <HoverLabel label="Download CV">
                        <a href={ResumePDF} download="Piyush_Dahiwadkar_Resume.pdf" className="absolute -top-6 left-8 md:left-16 inline-flex rotate-[-2deg] items-center   rounded-full border-4 border-white bg-purple-100  text-sm font-extrabold tracking-widest text-purple-600 shadow-sm transition-transform hover:rotate-1 hover:scale-105 dark:border-gray-700 dark:bg-purple-900/60 dark:text-purple-300">
                            <IconAnimation icon={FileCodeCorner} StrockWidth={2} className="w-24 h-24 " fastIconClassName="text-blue-500" iconClassName="text-blue-500" slowIconClassName="text-blue-800" />
                        </a>
                    </HoverLabel>
                </Node>

                {/* Random Dev Image 1 */}
                <Node initialX={1150} initialY={300} zIndex={4}>
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.2 }}
                        className="max-w-[200px] -rotate-3 transform cursor-pointer transition-all duration-300 hover:rotate-2 hover:scale-105"
                    >
                        <HoverLabel label="Code & Chill">
                            <img
                                src={DevLaptop}
                                alt="Dev Laptop Desk"
                                className="w-full rounded-[2.5rem] object-cover shadow-sm border-4 border-white"
                            />
                        </HoverLabel>
                    </motion.div>
                </Node>

                {/* Random Dev Image 2 */}
                <Node initialX={1450} initialY={1100} zIndex={4}>
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1.5 }}
                        className="max-w-[180px] rotate-6 transform cursor-pointer transition-all duration-300 hover:rotate-0 hover:scale-105"
                    >
                        <HoverLabel label="Fuel Station ☕">
                            <img
                                src={DevCoffee}
                                alt="Coffee and Book"
                                className="w-full rounded-[2.5rem] object-cover shadow-sm border-4 border-white"
                            />
                        </HoverLabel>
                    </motion.div>
                </Node>

                {/* Random Dev Image 3 */}
                <Node initialX={2150} initialY={1600} zIndex={4}>
                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.7 }}
                        className="max-w-[160px] rotate-2 transform cursor-pointer transition-all duration-300 hover:-rotate-3 hover:scale-105"
                    >
                        <HoverLabel label="Server & Setup">
                            <img
                                src={DevServer}
                                alt="Server setup"
                                className="w-full rounded-[2.5rem] object-cover shadow-sm border-4 border-white"
                            />
                        </HoverLabel>
                    </motion.div>
                </Node>

                {/* FlipCard Display */}

            </InfiniteCanvas >

            {/* --- Fixed UI Layer --- */}

            {/* Right Controls (Draw & Zoom & Theme) */}
            <div className="fixed right-8 bottom-8 z-50 flex flex-col items-center gap-4">
                {/* Dark Mode Toggle */}
                <button
                    onClick={toggleTheme}
                    className="rounded-full border-gray-200 bg-white/90 p-3 text-gray-700 shadow-2xl backdrop-blur-md transition-all outline-none hover:scale-105   focus:ring-gray-400  dark:border-gray-700 dark:bg-gray-800/90 dark:text-yellow-400"
                    title="Toggle Theme"
                >
                    <IconAnimation
                        icon={isDarkMode ? Sun : Moon}
                        className="h-8 w-8"


                    />
                </button>


                {/* Draw Button (Minimal Dark Theme) */}
                <Link
                    to="/draw"
                    className="rounded-full  border-gray-200 bg-white/90 p-3 text-gray-700 shadow-2xl backdrop-blur-md transition-all outline-none hover:scale-105  focus:ring-gray-400  dark:border-gray-700 dark:bg-gray-800/90 dark:text-yellow-400"
                    title="Open Drawing Canvas"
                >
                    <IconAnimation
                        icon={Pencil}
                        className="h-8 w-8"


                    />
                </Link>

                {/* Zoom Controls */}
                <div className="flex flex-col items-center gap-2 rounded-full border border-gray-200 bg-white/90 p-2 shadow-2xl backdrop-blur-md dark:border-gray-700 dark:bg-gray-800/90">
                    <button
                        onClick={() => handleZoom("in")}
                        className="rounded-full p-3 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                        title="Zoom In"
                    >
                        <ZoomIn className="h-5 w-5" />
                    </button>
                    <div className="h-px w-8 bg-gray-200 dark:bg-gray-700" />
                    <button
                        onClick={() => handleZoom("out")}
                        className="rounded-full p-3 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                        title="Zoom Out"
                    >
                        <ZoomOut className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Bottom Social Nav - Stack Dock */}
            <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2">
                <FloatingDock
                    desktopClassName="bg-white dark:bg-gray-800 backdrop-blur-md shadow-2xl border border-transparent dark:border-gray-700"
                    items={[
                        {
                            title: "Piyush2627",
                            icon: (
                                <IconAnimation
                                    icon={IconBrandGithub}
                                    StrockWidth={2}
                                    className="h-full w-full"
                                    iconClassName="h-[80%] w-[80%] text-black dark:text-white"
                                    fastIconClassName="h-[80%] w-[80%] text-blue-500"
                                    slowIconClassName="h-[80%] w-[80%] text-black dark:text-white"
                                />
                            ),
                            href: "https://github.com/Piyush2627",
                        },
                        {
                            title: "Piyush Dahiwadkar",
                            icon: (
                                <IconAnimation
                                    icon={IconBrandLinkedin}
                                    StrockWidth={2}
                                    className="h-full w-full"
                                    iconClassName="h-[80%] w-[80%] text-black dark:text-white"
                                    fastIconClassName="h-[80%] w-[80%] text-blue-500"
                                    slowIconClassName="h-[80%] w-[80%] text-black dark:text-white"
                                />
                            ),
                            href: "https://www.linkedin.com/in/piyushdahiwadkar/",
                        },
                        {
                            title: "piyushdahiwadar89@gmail.com",
                            icon: (
                                <IconAnimation
                                    icon={IconBrandGmail}
                                    StrockWidth={2}
                                    className="h-full w-full"
                                    iconClassName="h-[100%] w-[100%] text-black dark:text-white"
                                    fastIconClassName="h-[100%] w-[100%] text-blue-500"
                                    slowIconClassName="h-[100%] w-[100%] text-black dark:text-white"
                                />
                            ),
                            href: "mailto:piyushdahiwadar89@gmail.com",
                        },
                        {
                            title: "+91 9662722205",
                            icon: (
                                <IconAnimation
                                    icon={IconPhone}
                                    StrockWidth={2}
                                    className="h-full w-full"
                                    iconClassName="h-[80%] w-[80%] text-black dark:text-white"
                                    fastIconClassName="h-[80%] w-[80%] text-blue-500"
                                    slowIconClassName="h-[80%] w-[80%] text-black dark:text-white"
                                />
                            ),
                            href: "tel:9662722205",
                        },
                    ]}
                />
            </div>
        </>
    );
}

export default Home;
