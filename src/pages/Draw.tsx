import { useState, useEffect } from 'react';
import { useMotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { InfiniteCanvas } from '../components/InfiniteCanvas';
import { DrawingLayer } from '../components/DrawingLayer';
import type { Stroke } from '../components/DrawingLayer';
import { ZoomIn, ZoomOut, ArrowLeft, Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Draw() {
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
          className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-5 py-3 rounded-full shadow-lg border border-gray-200 text-gray-900 font-bold hover:bg-gray-100 transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="w-5 h-5" />
          Back Home
        </Link>
      </div>

      {/* Zoom Controls */}
      <div className="fixed bottom-8 right-8 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-2xl border border-gray-200 flex flex-col items-center gap-2 z-50">
        <button
          onClick={() => handleZoom('in')}
          className="p-3 rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <div className="w-8 h-px bg-gray-200" />
        <button
          onClick={() => handleZoom('out')}
          className="p-3 rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
      </div>

      {/* Drawing Toolbar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-2xl border border-gray-200 flex items-center gap-3 z-50 animate-in slide-in-from-bottom-8 duration-500">
        <div className="flex items-center gap-3 px-4 py-2 border-r border-gray-200">
          {['#aa3bff', '#f43f5e', '#10b981', '#3b82f6', '#111827'].map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-transform duration-200 shadow-sm",
                color === c ? "scale-125 border-white ring-2 ring-gray-400" : "border-transparent hover:scale-110"
              )}
              style={{ backgroundColor: c }}
              aria-label={`Select color ${c}`}
            />
          ))}
        </div>
        <button
          onClick={() => setStrokes([])}
          className="flex items-center gap-2 px-5 py-2 mr-2 rounded-full font-medium text-red-500 hover:bg-red-50 transition-colors"
          title="Clear Canvas"
        >
          <Trash2 className="w-5 h-5" />
          Clear
        </button>
      </div>

    </>
  );
}
