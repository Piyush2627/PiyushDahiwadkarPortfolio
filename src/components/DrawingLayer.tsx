import React, { useRef, useState } from "react";
import { MotionValue } from "framer-motion";

export type Point = { x: number; y: number };
export type Stroke = {
  id: string;
  points: Point[];
  color: string;
  width: number;
};

interface DrawingLayerProps {
  mode: "drag" | "draw";
  strokes: Stroke[];
  setStrokes: React.Dispatch<React.SetStateAction<Stroke[]>>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  color: string;
}

export function DrawingLayer({
  mode,
  strokes,
  setStrokes,
  x,
  y,
  scale,
  color,
}: DrawingLayerProps) {
  const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const getPoint = (e: React.PointerEvent) => {
    // Convert screen coordinates to world coordinates by compensating for the current container pan and scale
    const px = (e.clientX - x.get()) / scale.get();
    const py = (e.clientY - y.get()) / scale.get();
    return { x: px, y: py };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (mode !== "draw") return;
    const pt = getPoint(e);
    setCurrentStroke({
      id: Date.now().toString(),
      points: [pt],
      color: color,
      width: 4,
    });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (mode !== "draw" || !currentStroke) return;
    const pt = getPoint(e);
    setCurrentStroke((prev) => {
      if (!prev) return prev;
      return { ...prev, points: [...prev.points, pt] };
    });
  };

  const onPointerUp = () => {
    if (mode !== "draw" || !currentStroke) return;
    setStrokes((prev) => [...prev, currentStroke]);
    setCurrentStroke(null);
  };

  const toPathData = (points: Point[]) => {
    if (points.length === 0) return "";
    // A simple SVG polyline calculation! For a production app we'd use curve fitting (perfect-freehand).
    return points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
      .join(" ");
  };

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 h-full w-full touch-none"
      style={{
        pointerEvents: mode === "draw" ? "auto" : "none",
        overflow: "visible",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {strokes.map((stroke) => (
        <path
          key={stroke.id}
          d={toPathData(stroke.points)}
          fill="none"
          stroke={stroke.color}
          strokeWidth={stroke.width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {currentStroke && (
        <path
          d={toPathData(currentStroke.points)}
          fill="none"
          stroke={currentStroke.color}
          strokeWidth={currentStroke.width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
