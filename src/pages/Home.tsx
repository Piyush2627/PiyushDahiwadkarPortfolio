import { useEffect } from 'react';
import { useMotionValue, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { InfiniteCanvas } from '../components/InfiniteCanvas';
import { Node } from '../components/DraggableNode';
import { Pencil, Globe, ZoomIn, ZoomOut, Moon, Sun } from 'lucide-react';
import { IconBrandBehance, IconBrandLinkedin, IconBrandGmail } from '@tabler/icons-react';
import { AnimatedTestimonialsDemo } from '../components/TestimonialsBlock';
import { FloatingDock } from '../components/ui/floating-dock';
import { FlipCard } from '../components/FlipCard';
import { HoverGif } from '../components/HoverGif';
import { HeroTextAnimation } from '../components/HeroTextAnimation';
import myGif from '../assets/Images/ezgif-7379c212f2e59c26.gif';
import { useDarkMode } from '../hooks/useDarkMode';

function Home() {
    const { isDarkMode, toggleTheme } = useDarkMode();
    useEffect(() => {
        toast("Drag canvas to pan", {
            id: 'home-toast',
            duration: 4000,
        });
    }, []);

    // Global pan state
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const scale = useMotionValue(1);

    const handleZoom = (direction: 'in' | 'out') => {
        const current = scale.get();
        const step = 0.25;
        const newScale = direction === 'in' ? current + step : current - step;
        scale.set(Math.max(0.25, Math.min(newScale, 3)));
    };

    return (
        <>
            <InfiniteCanvas mode="drag" x={x} y={y} scale={scale}>

                {/* --- Draggable Content Below --- */}

                {/* Hero Text */}
                <Node initialX={0} initialY={0} zIndex={5}>
                    <HeroTextAnimation />
                </Node>

                {/* Profile / LinkedIn Card */}
                <Node initialX={1000} initialY={500} zIndex={10}>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-gray-700 flex flex-col items-center gap-4 w-64 transform rotate-[-3deg] hover:rotate-0 transition-transform duration-300">
                        <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#aa3bff] to-[#f09] p-1 shadow-inner relative">
                            <div className="w-full h-full bg-white dark:bg-gray-900 rounded-full flex items-center justify-center text-4xl font-black text-[#aa3bff]">
                                PD
                            </div>
                            <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 border-4 border-white dark:border-gray-800 rounded-full"></div>
                        </div>
                        <div className="text-center mt-2">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Piyush Dahiwadkar</h2>
                            <p className="text-sm text-[#aa3bff] font-bold tracking-wide uppercase mt-1">Frontend Developer</p>
                        </div>
                        <a
                            href="https://www.linkedin.com/in/piyushdahiwadkar/"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 flex items-center gap-2 bg-[#0077b5] text-white px-6 py-3 rounded-full font-bold hover:bg-[#005e93] hover:shadow-lg transition-all w-full justify-center"
                            onPointerDown={(e) => e.stopPropagation()}
                        >
                            <Globe className="w-5 h-5" />
                            Connect
                        </a>
                    </div>
                </Node>

                {/* Project Card Example 1 */}
                <Node initialX={500} initialY={400} zIndex={10}>
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 w-80 transform rotate-3 hover:rotate-0 transition-all duration-300 hover:shadow-2xl">
                        <div className="w-full h-48 bg-gray-100 dark:bg-gray-700 rounded-2xl mb-5 overflow-hidden relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 flex flex-col items-center justify-center text-white transition-transform group-hover:scale-105 duration-500">
                                <span className="text-5xl mb-2">🚀</span>
                                <span className="font-bold tracking-widest text-sm opacity-80">E-COMMERCE</span>
                            </div>
                        </div>
                        <div className="flex gap-2 mb-3">
                            <span className="px-3 py-1 text-xs font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full">React</span>
                            <span className="px-3 py-1 text-xs font-bold bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full">Tailwind</span>
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-1">Modern Storefront</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">High-performance e-commerce frontend with cart management.</p>
                    </div>
                </Node>

                {/* Project Card Example 2 */}
                <Node initialX={1250} initialY={800} zIndex={10}>
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 w-80 transform -rotate-2 hover:rotate-0 transition-all duration-300 hover:shadow-2xl">
                        <div className="w-full h-48 bg-gray-100 dark:bg-gray-700 rounded-2xl mb-5 overflow-hidden relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 flex flex-col items-center justify-center text-white transition-transform group-hover:scale-105 duration-500">
                                <span className="text-5xl mb-2">🌿</span>
                                <span className="font-bold tracking-widest text-sm opacity-80">ECO DASHBOARD</span>
                            </div>
                        </div>
                        <div className="flex gap-2 mb-3">
                            <span className="px-3 py-1 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 rounded-full">UI/UX</span>
                            <span className="px-3 py-1 text-xs font-bold bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-300 rounded-full">Frontend</span>
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-1">EcoWaste Management</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Interactive dashboard interface for tracking environmental metrics.</p>
                    </div>
                </Node>



                {/* Animated GIF Hover Display */}
                <Node initialX={550} initialY={0} zIndex={8}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.4 }}
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.8 }}
                            className=" transform rotate-2 hover:rotate-0 transition-all duration-300 hover:shadow-2xl max-w-xs cursor-pointer"
                        >
                            <HoverGif
                                src={myGif}
                                alt="Animated GIF"
                                className="w-full rounded-2xl shadow-inner object-cover"
                            />
                        </motion.div>
                    </motion.div>
                </Node>

                {/* FlipCard Display */}
                <Node initialX={1300} initialY={400} zIndex={12}>
                    <FlipCard
                        className="w-64 h-80"
                        direction="horizontal"
                        frontContent={
                            <div className="w-full h-full bg-gradient-to-tr from-[#aa3bff] to-[#f09] text-white flex flex-col items-center justify-center p-6 text-center">
                                <span className="text-6xl mb-4">✨</span>
                                <h3 className="font-black text-2xl mb-2 tracking-wide">Hover Me</h3>
                                <p className="text-sm font-medium opacity-90 uppercase tracking-widest">Flip Card</p>
                            </div>
                        }
                        backContent={
                            <div className="w-full h-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white flex flex-col items-center justify-center p-8 text-center shadow-inner">
                                <span className="text-4xl mb-4">👋</span>
                                <h3 className="font-extrabold text-2xl text-gray-900 dark:text-white mb-2">Native Card</h3>
                                <p className="font-medium text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                                    Built purely with React & Framer Motion for maximum performance and zero bloat!
                                </p>
                            </div>
                        }
                    />
                </Node>
                <Node className="cursor-auto" initialX={550} initialY={750} zIndex={10}>
                    <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 w-[900px] overflow-hidden transform rotate-1 transition-all duration-500 hover:rotate-0">
                        <AnimatedTestimonialsDemo />
                    </div>
                </Node>

            </InfiniteCanvas>

            {/* --- Fixed UI Layer --- */}

            {/* Right Controls (Draw & Zoom & Theme) */}
            <div className="fixed bottom-8 right-8 flex flex-col items-center gap-4 z-50">

                {/* Dark Mode Toggle */}
                <button
                    onClick={toggleTheme}
                    className="bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-yellow-400 p-4 rounded-full shadow-2xl hover:scale-105 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 backdrop-blur-md border border-gray-200 dark:border-gray-700"
                    title="Toggle Theme"
                >
                    {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* Draw Button (Minimal Dark Theme) */}
                <Link
                    to="/draw"
                    className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 p-4 rounded-full shadow-2xl hover:scale-105 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                    title="Open Drawing Canvas"
                >
                    <Pencil className="w-5 h-5" />
                </Link>

                {/* Zoom Controls */}
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-2 rounded-full shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col items-center gap-2">
                    <button
                        onClick={() => handleZoom('in')}
                        className="p-3 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors"
                        title="Zoom In"
                    >
                        <ZoomIn className="w-5 h-5" />
                    </button>
                    <div className="w-8 h-px bg-gray-200 dark:bg-gray-700" />
                    <button
                        onClick={() => handleZoom('out')}
                        className="p-3 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors"
                        title="Zoom Out"
                    >
                        <ZoomOut className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Bottom Social Nav - Stack Dock */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
                <FloatingDock
                    desktopClassName="bg-white dark:bg-gray-800 backdrop-blur-md shadow-2xl border border-transparent dark:border-gray-700"
                    items={[
                        {
                            title: "Behance",
                            icon: <IconBrandBehance className="h-full w-full text-[#1769ff]" stroke={2} />,
                            href: "#",
                        },
                        {
                            title: "LinkedIn",
                            icon: <IconBrandLinkedin className="h-full w-full text-[#0a66c2]" stroke={2} />,
                            href: "https://www.linkedin.com/in/piyushdahiwadkar/",
                        },
                        {
                            title: "Contact",
                            icon: <IconBrandGmail className="h-full w-full text-[#ea4335]" stroke={2} />,
                            href: "mailto:piyush@example.com",
                        }
                    ]}
                />
            </div>

        </>
    );
}

export default Home;
