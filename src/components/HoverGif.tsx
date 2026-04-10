import { useRef, useState, useEffect } from "react";

interface HoverGifProps {
  src: string;
  alt?: string;
  className?: string;
}

export function HoverGif({ src, alt, className }: HoverGifProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setIsLoaded(true);
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0);
        }
      }
    };
  }, [src]);

  return (
    <div
      className={`relative inline-block overflow-hidden ${className || ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={() => {
        // To allow dragging in InfiniteCanvas without triggering clicks immediately if not needed
        // But dragging is handled by parent Node anyway.
      }}
    >
      {/* The animated gif in the background */}
      <img
        src={src}
        alt={alt || "Animated"}
        className={`block h-full w-full object-cover transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        draggable={false}
      />

      {/* The static first frame overlay */}
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          isHovered ? "opacity-0" : "opacity-100"
        }`}
        style={{ visibility: isLoaded ? "visible" : "hidden" }}
      />
    </div>
  );
}
