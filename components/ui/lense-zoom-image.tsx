import { useState, useRef } from 'react';

interface LensZoomImageProps {
  src: string;
  alt: string;
}

interface Position {
  x: number;
  y: number;
}

const LensZoomImage = ({ src, alt }: LensZoomImageProps) => {
    console.log("image path: ", src)
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    // Calculate percentage position of the mouse
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setPosition({ x, y });
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full overflow-hidden bg-[#F9FAFB] cursor-zoom-in group mb-2 flex items-center justify-center"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
    >
      <div
        className="relative w-full h-full flex justify-center items-center transition-transform duration-200 ease-out"
        style={{
          transformOrigin: `${position.x}% ${position.y}%`,
          transform: isHovering ? 'scale(2)' : 'scale(1)', // scale(2) = 200% zoom
        }}
      >
        <img
          src={src}
          alt={alt}
          className="object-contain w-full h-full"
          style={{ width: 200, height: 200 }}
        />
      </div>
    </div>
  );
};

export default LensZoomImage;