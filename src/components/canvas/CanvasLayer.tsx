import React, { memo } from "react";
import { Layer } from "react-konva";
import { CanvasElement } from "../../store/types";
import TextElement from "../elements/TextElement";
import ImageElement from "../elements/ImageElement";
import CanvasBackground from "./CanvasBackground";
import CanvasTransformer from "./CanvasTransformer";
import { useVirtualization } from "../../hooks/useVirtualization";
import Konva from "konva";

interface CanvasLayerProps {
  elements: CanvasElement[];
  selectedElementId: string | null;
  backgroundColor: string;
  stageRef: React.RefObject<Konva.Stage>;
  onElementSelect: (elementId: string) => void;
  viewport: {
    x: number;
    y: number;
    width: number;
    height: number;
    zoom: number;
  };
  onVisibleCountChange?: (count: number) => void;
}

const CanvasLayer: React.FC<CanvasLayerProps> = memo(
  ({
    elements,
    selectedElementId,
    backgroundColor,
    stageRef,
    onElementSelect,
    viewport,
    onVisibleCountChange,
  }) => {
    const { visibleElements, totalElements } = useVirtualization(
      elements,
      viewport
    );

    // Report visible count for performance monitoring
    React.useEffect(() => {
      onVisibleCountChange?.(visibleElements.length);
    }, [visibleElements.length, onVisibleCountChange]);

    return (
      <Layer
        // Performance optimizations for large element counts
        listening={totalElements < 2000} // Disable event listening for very large counts
        perfectDrawEnabled={totalElements < 1000} // Disable perfect draw for performance
      >
        {/* Background */}
        <CanvasBackground width={1200} height={800} fill={backgroundColor} />

        {/* Performance info for debugging */}
        {totalElements > 100 && (
          <React.Fragment>{/* Render performance indicator */}</React.Fragment>
        )}

        {/* Elements - only render visible ones */}
        {visibleElements.map((element) => {
          const isSelected = element.id === selectedElementId;

          if (element.type === "text") {
            return (
              <TextElement
                key={element.id}
                element={element}
                isSelected={isSelected}
                onSelect={() => onElementSelect(element.id)}
              />
            );
          } else if (element.type === "image") {
            return (
              <ImageElement
                key={element.id}
                element={element}
                isSelected={isSelected}
                onSelect={() => onElementSelect(element.id)}
              />
            );
          }
          return null;
        })}

        {/* Transformer */}
        <CanvasTransformer
          selectedElementId={selectedElementId}
          stageRef={stageRef}
        />
      </Layer>
    );
  }
);

CanvasLayer.displayName = "CanvasLayer";

export default CanvasLayer;
