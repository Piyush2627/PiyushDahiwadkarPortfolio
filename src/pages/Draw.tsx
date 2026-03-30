import { useState, useEffect } from 'react';
import { useMotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { InfiniteCanvas } from '../components/InfiniteCanvas';
import { DrawingLayer } from '../components/DrawingLayer';
import type { Stroke } from '../components/DrawingLayer';
import { ZoomIn, ZoomOut, ArrowLeft, Trash2, Moon, Sun } from 'lucide-react';
import { cn } from '../utils/cn';
import { useDarkMode } from '../hooks/useDarkMode';

export default function Draw() {
  const { isDarkMode, toggleTheme } = useDarkMode();
  useEffect(() => {
    toast("🎨 Draw anything! Hold 'Z' and scroll to zoom.", {
      id: 'draw-toast',
      duration: 4000
    });
  }, []);

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [color, setColor] = useState('#aa3bff');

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
          className="flex items-center gap-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md px-5 py-3 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="w-5 h-5" />
          Back Home
        </Link>
      </div>

      {/* Zoom Controls & Theme */}
      <div className="fixed bottom-8 right-8 flex flex-col items-center gap-4 z-50">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-yellow-400 p-4 rounded-full shadow-2xl hover:scale-105 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 backdrop-blur-md border border-gray-200 dark:border-gray-700"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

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

      {/* Drawing Toolbar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-2 rounded-full shadow-2xl border border-gray-200 dark:border-gray-700 flex items-center gap-3 z-50 animate-in slide-in-from-bottom-8 duration-500">
        <div className="flex items-center gap-3 px-4 py-2 border-r border-gray-200 dark:border-gray-700">
          {['#aa3bff', '#f43f5e', '#10b981', '#3b82f6', '#111827'].map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-transform duration-200 shadow-sm",
                color === c ? "scale-125 border-white dark:border-gray-600 ring-2 ring-gray-400 dark:ring-gray-500" : "border-transparent hover:scale-110"
              )}
              style={{ backgroundColor: c }}
              aria-label={`Select color ${c}`}
            />
          ))}
        </div>
        <button
          onClick={() => setStrokes([])}
          className="flex items-center gap-2 px-5 py-2 mr-2 rounded-full font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
          title="Clear Canvas"
        >
          <Trash2 className="w-5 h-5" />
          Clear
        </button>
      </div>

    </>
  );
}
