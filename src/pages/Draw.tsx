import { useState, useEffect } from "react";
import { useMotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { InfiniteCanvas } from "../components/InfiniteCanvas";
import { DrawingLayer } from "../components/DrawingLayer";
import type { Stroke } from "../components/DrawingLayer";
import { ZoomIn, ZoomOut, ArrowLeft, Trash2, Moon, Sun } from "lucide-react";
import { cn } from "../utils/cn";
import { useDarkMode } from "../hooks/useDarkMode";

export default function Draw() {
  const { isDarkMode, toggleTheme } = useDarkMode();
  useEffect(() => {
    toast("🎨 Draw anything! Hold 'Z' and scroll to zoom.", {
      id: "draw-toast",
      duration: 4000,
    });
  }, []);

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [color, setColor] = useState("#aa3bff");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);

  const handleZoom = (direction: "in" | "out") => {
    const current = scale.get();
    const step = 0.25;
    const newScale = direction === "in" ? current + step : current - step;
    scale.set(Math.max(0.25, Math.min(newScale, 3)));
  };

  return (
    <>
      <InfiniteCanvas mode="draw" x={x} y={y} scale={scale}>
        <DrawingLayer
          mode="draw"
          strokes={strokes}
          setStrokes={setStrokes}
          x={x}
          y={y}
          scale={scale}
          color={color}
        />
      </InfiniteCanvas>

      {/* --- Fixed UI Layer --- */}

      <div className="fixed top-8 left-8 z-50">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-5 py-3 font-bold text-gray-900 shadow-lg backdrop-blur-md transition-all hover:-translate-x-1 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800/90 dark:text-gray-100 dark:hover:bg-gray-700"
        >
          <ArrowLeft className="h-5 w-5" />
          Back Home
        </Link>
      </div>

      {/* Zoom Controls & Theme */}
      <div className="fixed right-8 bottom-8 z-50 flex flex-col items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-full border border-gray-200 bg-white/90 p-4 text-gray-700 shadow-2xl backdrop-blur-md transition-all outline-none hover:scale-105 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:border-gray-700 dark:bg-gray-800/90 dark:text-yellow-400"
          title="Toggle Theme"
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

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

      {/* Drawing Toolbar */}
      <div className="animate-in slide-in-from-bottom-8 fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-gray-200 bg-white/90 p-2 shadow-2xl backdrop-blur-md duration-500 dark:border-gray-700 dark:bg-gray-800/90">
        <div className="flex items-center gap-3 border-r border-gray-200 px-4 py-2 dark:border-gray-700">
          {["#aa3bff", "#f43f5e", "#10b981", "#3b82f6", "#111827"].map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={cn(
                "h-8 w-8 rounded-full border-2 shadow-sm transition-transform duration-200",
                color === c
                  ? "scale-125 border-white ring-2 ring-gray-400 dark:border-gray-600 dark:ring-gray-500"
                  : "border-transparent hover:scale-110",
              )}
              style={{ backgroundColor: c }}
              aria-label={`Select color ${c}`}
            />
          ))}
        </div>
        <button
          onClick={() => setStrokes([])}
          className="mr-2 flex items-center gap-2 rounded-full px-5 py-2 font-medium text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-900/30"
          title="Clear Canvas"
        >
          <Trash2 className="h-5 w-5" />
          Clear
        </button>
      </div>
    </>
  );
}
