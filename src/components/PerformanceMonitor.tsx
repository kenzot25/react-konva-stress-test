import React, { useState, useEffect } from "react";

interface PerformanceMonitorProps {
  elementCount: number;
  visibleCount: number;
  zoom: number;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({
  elementCount,
  visibleCount,
  zoom,
}) => {
  const [fps, setFps] = useState(0);
  const [renderTime, setRenderTime] = useState(0);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const measureFPS = (currentTime: number) => {
      frameCount++;

      if (currentTime - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        frameCount = 0;
        lastTime = currentTime;
      }

      animationId = requestAnimationFrame(measureFPS);
    };

    animationId = requestAnimationFrame(measureFPS);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  const getPerformanceColor = () => {
    if (fps >= 50) return "text-green-400";
    if (fps >= 30) return "text-yellow-400";
    return "text-red-400";
  };

  const getVirtualizationEfficiency = () => {
    if (elementCount === 0) return 100;
    return Math.round((visibleCount / elementCount) * 100);
  };

  return (
    <div className="absolute top-4 right-4 bg-black bg-opacity-85 text-white p-3 rounded text-xs font-mono space-y-1">
      <div className="font-semibold text-blue-400">Performance Monitor</div>

      <div className="border-t border-gray-600 pt-1">
        <div className={`${getPerformanceColor()}`}>FPS: {fps}</div>
        <div>Zoom: {Math.round(zoom * 100)}%</div>
      </div>

      <div className="border-t border-gray-600 pt-1">
        <div>Total Elements: {elementCount.toLocaleString()}</div>
        <div>Visible: {visibleCount.toLocaleString()}</div>
        <div className="text-green-400">
          Efficiency: {getVirtualizationEfficiency()}%
        </div>
      </div>

      {elementCount > 1000 && (
        <div className="border-t border-gray-600 pt-1">
          <div className="text-yellow-400">High Element Count</div>
          <div className="text-xs">Virtualization Active</div>
        </div>
      )}

      {fps < 30 && elementCount > 500 && (
        <div className="border-t border-gray-600 pt-1">
          <div className="text-red-400">⚠ Low Performance</div>
          <div className="text-xs">Consider reducing zoom</div>
        </div>
      )}
    </div>
  );
};

export default PerformanceMonitor;
