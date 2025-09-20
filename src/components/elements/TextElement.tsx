import React, { memo } from "react";
import { Text } from "react-konva";
import { useCanvasStore } from "../../store/canvasStore";
import { TextElement as TextElementType } from "../../store/types";

interface TextElementProps {
  element: TextElementType;
  isSelected: boolean;
  onSelect: () => void;
}

const TextElement: React.FC<TextElementProps> = memo(
  ({ element, isSelected, onSelect }) => {
    const { updateElement } = useCanvasStore();

    return (
      <Text
        {...element}
        onClick={onSelect}
        onTap={onSelect}
        // Performance optimizations
        perfectDrawEnabled={false} // Disable for better performance
        shadowForStrokeEnabled={false} // Disable shadows for performance
        onDragEnd={(e) => {
          updateElement(element.id, {
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          const node = e.target;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          updateElement(element.id, {
            x: node.x(),
            y: node.y(),
            rotation: node.rotation(),
            scaleX,
            scaleY,
            fontSize: element.fontSize * scaleX,
          });

          // Reset scale to 1 after applying it to fontSize
          node.scaleX(1);
          node.scaleY(1);
        }}
      />
    );
  }
);

TextElement.displayName = "TextElement";

export default TextElement;
