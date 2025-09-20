import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import CanvasEditor from "./components/CanvasEditor";
import Toolbar from "./components/Toolbar";
import PageNavigator from "./components/PageNavigator";
import ElementsMenu from "./components/ElementsMenu";
import PerformanceMonitor from "./components/PerformanceMonitor";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useCanvasStore } from "./store/canvasStore";
import "./App.css";

const EditorPage: React.FC = () => {
  // Enable keyboard shortcuts
  useKeyboardShortcuts();

  const { pages, currentPageId, zoom } = useCanvasStore();
  const currentPage = pages.find((page: any) => page.id === currentPageId);
  const elementCount = currentPage?.elements.length || 0;

  const [dimensions, setDimensions] = useState({
    width: window.innerWidth - 512, // Subtract both sidebars width (256 + 256)
    height: window.innerHeight - 120, // Subtract toolbar height
  });

  const [visibleElementCount, setVisibleElementCount] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth - 512, // Subtract both sidebars width (256 + 256)
        height: window.innerHeight - 120,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Toolbar */}
      <Toolbar />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Elements Menu */}
        <ElementsMenu />

        {/* Page Navigator */}
        <PageNavigator />

        {/* Canvas Area */}
        <div className="flex-1 relative">
          <CanvasEditor
            width={dimensions.width}
            height={dimensions.height}
            onVisibleCountChange={setVisibleElementCount}
          />

          {/* Performance Monitor */}
          <PerformanceMonitor
            elementCount={elementCount}
            visibleCount={visibleElementCount}
            zoom={zoom}
          />
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/editor" element={<EditorPage />} />
          <Route path="/" element={<Navigate to="/editor" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
