import React, { useRef } from "react";
import { useCanvasStore } from "../store/canvasStore";
import { ImageElement, Page, CanvasElement } from "../store/types";

const Toolbar: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    tool,
    zoom,
    selectedElementId,
    pages,
    currentPageId,
    setTool,
    setZoom,
    addElement,
    deleteElement,
    applyStressTestTemplate,
    clearCanvas,
    updateElement,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useCanvasStore();

  const currentPage = pages.find((page: Page) => page.id === currentPageId);
  const selectedElement = currentPage?.elements.find(
    (el: CanvasElement) => el.id === selectedElementId
  );

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          const newImage: Omit<ImageElement, "id"> = {
            type: "image",
            x: 100,
            y: 100,
            width: 200,
            height: 200,
            src: result,
            rotation: 0,
            scaleX: 1,
            scaleY: 1,
            draggable: true,
          };
          addElement(newImage);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleZoomChange = (delta: number) => {
    setZoom(zoom + delta);
  };

  const handleElementUpdate = (field: string, value: any) => {
    if (selectedElementId) {
      updateElement(selectedElementId, { [field]: value });
    }
  };

  return (
    <div className="bg-white border-b border-gray-300 p-4 shadow-sm">
      {/* Main Toolbar */}
      <div className="flex items-center gap-4 mb-4">
        {/* Tools */}
        <div className="flex gap-2 border-r border-gray-300 pr-4">
          <button
            onClick={() => setTool("select")}
            className={`px-3 py-2 rounded ${
              tool === "select"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            Select
          </button>
          <button
            onClick={() => setTool("text")}
            className={`px-3 py-2 rounded ${
              tool === "text"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            Text
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Add Image
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2 border-r border-gray-300 pr-4">
          <button
            onClick={() => handleZoomChange(-0.1)}
            className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
          >
            -
          </button>
          <span className="text-sm font-mono w-16 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => handleZoomChange(0.1)}
            className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
          >
            +
          </button>
          <button
            onClick={() => {
              setZoom(1);
              // Reset stage position will be handled by the useEffect in CanvasEditor
            }}
            className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300 text-xs"
          >
            Reset Zoom
          </button>
        </div>

        {/* Undo/Redo */}
        <div className="flex gap-2 border-r border-gray-300 pr-4">
          <button
            onClick={undo}
            disabled={!canUndo()}
            className={`px-3 py-2 rounded text-sm ${
              canUndo()
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            ↶ Undo
          </button>
          <button
            onClick={redo}
            disabled={!canRedo()}
            className={`px-3 py-2 rounded text-sm ${
              canRedo()
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            ↷ Redo
          </button>
        </div>

        {/* Canvas Actions */}
        <div className="flex gap-2 border-r border-gray-300 pr-4">
          <button
            onClick={clearCanvas}
            className="px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Clear Canvas
          </button>
          <button
            onClick={applyStressTestTemplate}
            className="px-3 py-2 rounded bg-green-500 text-white hover:bg-green-600"
          >
            Stress Test (1000 Elements)
          </button>
        </div>

        {/* Element Actions */}
        {selectedElementId && (
          <div className="flex gap-2">
            <button
              onClick={() => deleteElement(selectedElementId)}
              className="px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Element Properties */}
      {selectedElement && (
        <div className="bg-gray-50 p-3 rounded border">
          <h3 className="text-sm font-semibold mb-2 capitalize">
            {selectedElement.type} Properties
          </h3>

          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-gray-600 mb-1">
                X Position
              </label>
              <input
                type="number"
                value={Math.round(selectedElement.x)}
                onChange={(e) =>
                  handleElementUpdate("x", parseInt(e.target.value) || 0)
                }
                className="w-full px-2 py-1 text-sm border rounded"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Y Position
              </label>
              <input
                type="number"
                value={Math.round(selectedElement.y)}
                onChange={(e) =>
                  handleElementUpdate("y", parseInt(e.target.value) || 0)
                }
                className="w-full px-2 py-1 text-sm border rounded"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Rotation
              </label>
              <input
                type="number"
                value={Math.round(selectedElement.rotation)}
                onChange={(e) =>
                  handleElementUpdate("rotation", parseInt(e.target.value) || 0)
                }
                className="w-full px-2 py-1 text-sm border rounded"
              />
            </div>

            {selectedElement.type === "text" && (
              <>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Font Size
                  </label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.fontSize)}
                    onChange={(e) =>
                      handleElementUpdate(
                        "fontSize",
                        parseInt(e.target.value) || 12
                      )
                    }
                    className="w-full px-2 py-1 text-sm border rounded"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">
                    Text
                  </label>
                  <input
                    type="text"
                    value={selectedElement.text}
                    onChange={(e) =>
                      handleElementUpdate("text", e.target.value)
                    }
                    className="w-full px-2 py-1 text-sm border rounded"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Color
                  </label>
                  <input
                    type="color"
                    value={selectedElement.fill}
                    onChange={(e) =>
                      handleElementUpdate("fill", e.target.value)
                    }
                    className="w-full h-8 border rounded"
                  />
                </div>
              </>
            )}

            {selectedElement.type === "image" && (
              <>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Width
                  </label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.width)}
                    onChange={(e) =>
                      handleElementUpdate(
                        "width",
                        parseInt(e.target.value) || 50
                      )
                    }
                    className="w-full px-2 py-1 text-sm border rounded"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Height
                  </label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.height)}
                    onChange={(e) =>
                      handleElementUpdate(
                        "height",
                        parseInt(e.target.value) || 50
                      )
                    }
                    className="w-full px-2 py-1 text-sm border rounded"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Performance Info */}
      <div className="mt-2 text-xs text-gray-500">
        Elements on canvas: {currentPage?.elements.length || 0} | Zoom:{" "}
        {Math.round(zoom * 100)}% | Selected:{" "}
        {selectedElement ? selectedElement.type : "None"}
      </div>
    </div>
  );
};

export default Toolbar;
