import React from "react";
import { useCanvasStore } from "../store/canvasStore";
import { TextElement, ImageElement } from "../store/types";

// Create default images
const createDefaultImage = (color: string, text: string, size = 80): string => {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Fill background
    ctx.fillStyle = `#${color}`;
    ctx.fillRect(0, 0, size, size);

    // Add border
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, size - 2, size - 2);

    // Add text
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold ${size / 4}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, size / 2, size / 2);
  }

  return canvas.toDataURL();
};

const DEFAULT_IMAGES = [
  {
    name: "Blue Square",
    src: createDefaultImage("4285F4", "IMG"),
    width: 100,
    height: 100,
  },
  {
    name: "Green Circle",
    src: createDefaultImage("34A853", "●"),
    width: 100,
    height: 100,
  },
];

const DEFAULT_TEXTS = [
  {
    name: "Heading",
    text: "Heading",
    fontSize: 32,
    fontFamily: "Arial",
    fill: "#000000",
  },
  {
    name: "Body Text",
    text: "Body text content",
    fontSize: 16,
    fontFamily: "Arial",
    fill: "#333333",
  },
  {
    name: "Caption",
    text: "Caption text",
    fontSize: 12,
    fontFamily: "Arial",
    fill: "#666666",
  },
];

const ElementsMenu: React.FC = () => {
  const { addElement } = useCanvasStore();

  const handleAddText = (textConfig: any) => {
    const newText: Omit<TextElement, "id"> = {
      type: "text",
      x: 100 + Math.random() * 200, // Random position near top-left
      y: 100 + Math.random() * 200,
      text: textConfig.text,
      fontSize: textConfig.fontSize,
      fontFamily: textConfig.fontFamily,
      fill: textConfig.fill,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      draggable: true,
    };
    addElement(newText);
  };

  const handleAddImage = (imageConfig: any) => {
    const newImage: Omit<ImageElement, "id"> = {
      type: "image",
      x: 100 + Math.random() * 200, // Random position near top-left
      y: 100 + Math.random() * 200,
      width: imageConfig.width,
      height: imageConfig.height,
      src: imageConfig.src,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      draggable: true,
    };
    addElement(newImage);
  };

  return (
    <div className="bg-white border-r border-gray-300 w-64 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold">Elements</h2>
        <div className="text-xs text-gray-500">Click to add to canvas</div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Text Elements */}
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-medium text-sm text-gray-700 mb-3">Text</h3>
          <div className="space-y-2">
            {DEFAULT_TEXTS.map((textConfig, index) => (
              <button
                key={index}
                onClick={() => handleAddText(textConfig)}
                className="w-full text-left p-3 border border-gray-200 rounded hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="font-medium text-sm">{textConfig.name}</div>
                <div
                  className="mt-1"
                  style={{
                    fontSize: Math.min(textConfig.fontSize, 14),
                    fontFamily: textConfig.fontFamily,
                    color: textConfig.fill,
                  }}
                >
                  {textConfig.text}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Image Elements */}
        <div className="p-4">
          <h3 className="font-medium text-sm text-gray-700 mb-3">Images</h3>
          <div className="space-y-2">
            {DEFAULT_IMAGES.map((imageConfig, index) => (
              <button
                key={index}
                onClick={() => handleAddImage(imageConfig)}
                className="w-full text-left p-3 border border-gray-200 rounded hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={imageConfig.src}
                    alt={imageConfig.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div>
                    <div className="font-medium text-sm">
                      {imageConfig.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {imageConfig.width}×{imageConfig.height}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Add Custom Element Button */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => {
              const input = document.createElement("input");
              input.type = "file";
              input.accept = "image/*";
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    const result = event.target?.result as string;
                    if (result) {
                      handleAddImage({
                        name: "Custom Image",
                        src: result,
                        width: 200,
                        height: 200,
                      });
                    }
                  };
                  reader.readAsDataURL(file);
                }
              };
              input.click();
            }}
            className="w-full px-3 py-2 text-sm border border-dashed border-gray-300 rounded hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            + Upload Custom Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default ElementsMenu;
