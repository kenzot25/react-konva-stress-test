import React, { useEffect, useState, memo } from "react";
import { Image as KonvaImage } from "react-konva";
import { useCanvasStore } from "../../store/canvasStore";
import { ImageElement as ImageElementType } from "../../store/types";

interface ImageElementProps {
  element: ImageElementType;
  isSelected: boolean;
  onSelect: () => void;
}

const ImageElement: React.FC<ImageElementProps> = memo(
  ({ element, isSelected, onSelect }) => {
    const { updateElement } = useCanvasStore();
    const [image, setImage] = useState<HTMLImageElement | null>(null);

    useEffect(() => {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        setImage(img);
      };
      img.src = element.src;
    }, [element.src]);

    if (!image) return null;

    return (
      <KonvaImage
        image={image}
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
            width: Math.max(5, element.width * scaleX),
            height: Math.max(5, element.height * scaleY),
            rotation: node.rotation(),
          });

          // Reset scale to 1
          node.scaleX(1);
          node.scaleY(1);
        }}
      />
    );
  }
);

ImageElement.displayName = "ImageElement";

export default ImageElement;
