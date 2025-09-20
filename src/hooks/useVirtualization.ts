import { useMemo } from "react";
import { CanvasElement } from "../store/types";

interface ViewportBounds {
  x: number;
  y: number;
  width: number;
  height: number;
  zoom: number;
}

const BUFFER_SIZE = 50; // Reduced buffer for better performance

// More aggressive thresholds based on element count
const getVirtualizationThreshold = (count: number) => {
  if (count <= 100) return count; // No virtualization
  if (count <= 500) return 25; // Light virtualization
  if (count <= 1500) return 15; // Medium virtualization
  return 10; // Aggressive virtualization for 1500+
};

export const useVirtualization = (
  elements: CanvasElement[],
  viewport: ViewportBounds
) => {
  const visibleElements = useMemo(() => {
    const threshold = getVirtualizationThreshold(elements.length);

    if (elements.length <= threshold) {
      return elements;
    }

    const viewLeft = -viewport.x / viewport.zoom - BUFFER_SIZE;
    const viewTop = -viewport.y / viewport.zoom - BUFFER_SIZE;
    const viewRight =
      (-viewport.x + viewport.width) / viewport.zoom + BUFFER_SIZE;
    const viewBottom =
      (-viewport.y + viewport.height) / viewport.zoom + BUFFER_SIZE;

    return elements.filter((element) => {
      // Calculate element bounds
      let elementWidth = 0;
      let elementHeight = 0;

      if (element.type === "text") {
        // Estimate text size
        elementWidth = element.text.length * element.fontSize * 0.6;
        elementHeight = element.fontSize * 1.2;
      } else if (element.type === "image") {
        elementWidth = element.width * (element.scaleX || 1);
        elementHeight = element.height * (element.scaleY || 1);
      }

      const elementLeft = element.x;
      const elementTop = element.y;
      const elementRight = element.x + elementWidth;
      const elementBottom = element.y + elementHeight;

      // Check if element intersects with viewport
      return !(
        elementRight < viewLeft ||
        elementLeft > viewRight ||
        elementBottom < viewTop ||
        elementTop > viewBottom
      );
    });
  }, [elements, viewport]);

  return {
    visibleElements,
    totalElements: elements.length,
    visibleCount: visibleElements.length,
  };
};
