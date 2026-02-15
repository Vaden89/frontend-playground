import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ResizableSliderProps {
  leftColor?: string;
  rightColor?: string;
  initialWidth?: number;
}

export function ResizableSlider({
  leftColor = "bg-blue-500",
  rightColor = "bg-pink-500",
  initialWidth = 50,
}: ResizableSliderProps) {
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(initialWidth);
  const [isDragging, setIsDragging] = useState(false);
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(initialWidth);

  function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    setIsDragging(true);

    event.currentTarget.setPointerCapture(event.pointerId);

    setStartX(event.clientX);
    setStartWidth(containerWidth);
  }

  function handlePointerUp() {
    setIsDragging(false);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;

    const parentWidth =
      mainContainerRef.current?.getBoundingClientRect().width!;

    const deltaPercent = (deltaX / parentWidth) * 100;

    const newWidth = startWidth - deltaPercent;
    setContainerWidth(newWidth);
  }

  return (
    <div className="w-full max-w-screen overflow-hidden h-dvh flex flex-col items-center justify-center">
      <div ref={mainContainerRef} className="w-full h-full flex ">
        <div className={`flex-1 h-full ${leftColor}`}></div>
        <div
          style={{
            width: `${containerWidth}%`,
          }}
          className={`shrink-0 max-w-full h-full ${rightColor} relative`}
        >
          <button
            onPointerUp={handlePointerUp}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            className="absolute top-1/2 -left-5 w-10 h-10 rounded-full bg-white transform -translate-y-1/2 flex items-center shadow-lg hover:shadow-xl transition-shadow"
          >
            <ArrowLeft />
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
