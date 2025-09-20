import React, { useEffect, useRef } from "react";
import { Transformer } from "react-konva";
import Konva from "konva";

interface CanvasTransformerProps {
  selectedElementId: string | null;
  stageRef: React.RefObject<Konva.Stage>;
}

const CanvasTransformer: React.FC<CanvasTransformerProps> = ({
  selectedElementId,
  stageRef,
}) => {
  const transformerRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (selectedElementId && transformerRef.current && stageRef.current) {
      const selectedNode = stageRef.current.findOne(`#${selectedElementId}`);
      if (selectedNode) {
        transformerRef.current.nodes([selectedNode]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    } else if (transformerRef.current) {
      transformerRef.current.nodes([]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [selectedElementId, stageRef]);

  return (
    <Transformer
      ref={transformerRef}
      boundBoxFunc={(oldBox, newBox) => {
        // Limit resize
        if (newBox.width < 5 || newBox.height < 5) {
          return oldBox;
        }
        return newBox;
      }}
    />
  );
};

export default CanvasTransformer;
