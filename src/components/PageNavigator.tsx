import React, { useState } from "react";
import { useCanvasStore } from "../store/canvasStore";
import { Page, CanvasElement } from "../store/types";

const PageNavigator: React.FC = () => {
  const [isRenaming, setIsRenaming] = useState<string | null>(null);
  const [renamingValue, setRenamingValue] = useState("");

  const {
    pages,
    currentPageId,
    addPage,
    deletePage,
    setCurrentPage,
    renamePage,
  } = useCanvasStore();

  const handleStartRename = (pageId: string, currentName: string) => {
    setIsRenaming(pageId);
    setRenamingValue(currentName);
  };

  const handleFinishRename = () => {
    if (isRenaming && renamingValue.trim()) {
      renamePage(isRenaming, renamingValue.trim());
    }
    setIsRenaming(null);
    setRenamingValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleFinishRename();
    } else if (e.key === "Escape") {
      setIsRenaming(null);
      setRenamingValue("");
    }
  };

  return (
    <div className="bg-white border-r border-gray-300 w-64 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Pages</h2>
          <button
            onClick={() => addPage()}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
          >
            + Add Page
          </button>
        </div>
        <div className="text-xs text-gray-500">
          {pages.length} page{pages.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Page List */}
      <div className="flex-1 overflow-y-auto">
        {pages.map((page: Page, index: number) => (
          <div
            key={page.id}
            className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
              page.id === currentPageId
                ? "bg-blue-50 border-l-4 border-l-blue-500"
                : ""
            }`}
            onClick={() => setCurrentPage(page.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                {isRenaming === page.id ? (
                  <input
                    type="text"
                    value={renamingValue}
                    onChange={(e) => setRenamingValue(e.target.value)}
                    onBlur={handleFinishRename}
                    onKeyDown={handleKeyPress}
                    className="w-full px-2 py-1 text-sm border rounded"
                    autoFocus
                  />
                ) : (
                  <div
                    className="font-medium text-sm"
                    onDoubleClick={() => handleStartRename(page.id, page.name)}
                  >
                    {page.name}
                  </div>
                )}
                <div className="text-xs text-gray-500 mt-1">
                  {page.elements.length} element
                  {page.elements.length !== 1 ? "s" : ""}
                </div>
              </div>

              <div className="flex items-center gap-1 ml-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartRename(page.id, page.name);
                  }}
                  className="p-1 text-gray-400 hover:text-gray-600 text-xs"
                  title="Rename page"
                >
                  ✏️
                </button>

                {pages.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Delete page "${page.name}"?`)) {
                        deletePage(page.id);
                      }
                    }}
                    className="p-1 text-red-400 hover:text-red-600 text-xs"
                    title="Delete page"
                  >
                    🗑️
                  </button>
                )}
              </div>
            </div>

            {/* Page thumbnail preview */}
            <div className="mt-2 bg-gray-100 rounded p-2 text-xs">
              <div className="flex flex-wrap gap-1">
                {page.elements.slice(0, 5).map((element: CanvasElement) => (
                  <span
                    key={element.id}
                    className={`px-1 py-0.5 rounded text-xs ${
                      element.type === "text"
                        ? "bg-blue-200 text-blue-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    {element.type === "text"
                      ? element.text.substring(0, 10) +
                        (element.text.length > 10 ? "..." : "")
                      : "IMG"}
                  </span>
                ))}
                {page.elements.length > 5 && (
                  <span className="px-1 py-0.5 rounded text-xs bg-gray-200 text-gray-600">
                    +{page.elements.length - 5}
                  </span>
                )}
              </div>
              {page.elements.length === 0 && (
                <span className="text-gray-500">Empty page</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-500 text-center">
          Double-click page name to rename
        </div>
      </div>
    </div>
  );
};

export default PageNavigator;
