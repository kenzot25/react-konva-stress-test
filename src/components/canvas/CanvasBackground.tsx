import React from "react";
import { Rect } from "react-konva";

interface CanvasBackgroundProps {
  width: number;
  height: number;
  fill: string;
}

const CanvasBackground: React.FC<CanvasBackgroundProps> = ({
  width,
  height,
  fill,
}) => {
  return <Rect width={width} height={height} fill={fill} />;
};

export default CanvasBackground;
