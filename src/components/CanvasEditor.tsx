import React, { useRef, useCallback, useState } from "react";
import { Stage } from "react-konva";
import { useCanvasStore } from "../store/canvasStore";
import { TextElement, Page } from "../store/types";
import CanvasLayer from "./canvas/CanvasLayer";
import { useDebounce } from "../hooks/useDebounce";
import { useThrottle } from "../hooks/useThrottle";
import Konva from "konva";

interface CanvasEditorProps {
  width: number;
  height: number;
  onVisibleCountChange?: (count: number) => void;
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({
  width,
  height,
  onVisibleCountChange,
}) => {
  const stageRef = useRef<Konva.Stage>(null);
  const [tempZoom, setTempZoom] = useState(1);

  const {
    pages,
    currentPageId,
    selectedElementId,
    tool,
    zoom,
    stagePosition,
    selectElement,
    addElement,
    setStagePosition,
    setZoom,
  } = useCanvasStore();

  const currentPage = pages.find((page: Page) => page.id === currentPageId);

  // Dynamic debounce based on element count for better performance
  const elementCount = currentPage?.elements.length || 0;
  const debounceDelay =
    elementCount > 2000 ? 100 : elementCount > 1000 ? 75 : 50;
  const debouncedZoom = useDebounce(tempZoom, debounceDelay);

  // Apply debounced zoom to store
  React.useEffect(() => {
    if (debouncedZoom !== zoom) {
      setZoom(debouncedZoom);
    }
  }, [debouncedZoom, zoom, setZoom]);

  // Handle stage click/touch
  const handleStagePointerDown = useCallback(
    (e: Konva.KonvaEventObject<PointerEvent>) => {
      // Check if clicked on empty area
      if (e.target === e.target.getStage()) {
        if (tool === "text") {
          const stage = e.target.getStage();
          const pointerPosition = stage?.getPointerPosition();
          if (pointerPosition) {
            const newText: Omit<TextElement, "id"> = {
              type: "text",
              x: (pointerPosition.x - stagePosition.x) / zoom,
              y: (pointerPosition.y - stagePosition.y) / zoom,
              text: "Double click to edit",
              fontSize: 24,
              fontFamily: "Arial",
              fill: "#000000",
              rotation: 0,
              scaleX: 1,
              scaleY: 1,
              draggable: true,
            };
            addElement(newText);
          }
        } else {
          selectElement(null);
        }
      }
    },
    [tool, zoom, stagePosition, addElement, selectElement]
  );

  // Handle wheel for zoom (centered zoom) with throttling for performance
  const handleWheelInternal = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();

      const stage = stageRef.current;
      if (!stage) return;

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const factor = 1.1;
      const newScale = direction > 0 ? tempZoom * factor : tempZoom / factor;
      const clampedScale = Math.max(0.1, Math.min(5, newScale));

      setTempZoom(clampedScale);

      // Keep the stage centered - calculate position to center the canvas
      const canvasWidth = 1200;
      const canvasHeight = 800;
      const centerX = (width - canvasWidth * clampedScale) / 2;
      const centerY = (height - canvasHeight * clampedScale) / 2;

      setStagePosition({ x: centerX, y: centerY });
    },
    [tempZoom, width, height, setStagePosition]
  );

  // Throttle wheel events based on element count
  const throttleDelay = elementCount > 2000 ? 32 : elementCount > 1000 ? 16 : 8;
  const handleWheel = useThrottle(handleWheelInternal, throttleDelay);

  // Center the stage initially and on resize
  React.useEffect(() => {
    const canvasWidth = 1200;
    const canvasHeight = 800;
    const centerX = (width - canvasWidth * tempZoom) / 2;
    const centerY = (height - canvasHeight * tempZoom) / 2;

    setStagePosition({ x: centerX, y: centerY });
  }, [width, height, tempZoom, setStagePosition]);

  if (!currentPage) return null;

  return (
    <div
      className="canvas-container bg-gray-100 overflow-hidden"
      style={{ width, height }}
    >
      <Stage
        ref={stageRef}
        width={width}
        height={height}
        scaleX={tempZoom}
        scaleY={tempZoom}
        x={stagePosition.x}
        y={stagePosition.y}
        onPointerDown={handleStagePointerDown}
        onWheel={handleWheel}
        draggable={false}
        // Performance optimizations
        perfectDrawEnabled={elementCount < 1000}
        hitGraphEnabled={elementCount < 2000}
      >
        <CanvasLayer
          elements={currentPage.elements}
          selectedElementId={selectedElementId}
          backgroundColor={currentPage.background}
          stageRef={stageRef}
          onElementSelect={selectElement}
          viewport={{
            x: stagePosition.x,
            y: stagePosition.y,
            width,
            height,
            zoom: tempZoom,
          }}
          onVisibleCountChange={onVisibleCountChange}
        />
      </Stage>
    </div>
  );
};

export default CanvasEditor;
