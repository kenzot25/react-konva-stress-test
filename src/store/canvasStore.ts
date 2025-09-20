import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import {
  CanvasStore,
  Page,
  CanvasElement,
  TextElement,
  ImageElement,
  HistoryState,
} from "./types";

// Create initial page
const createInitialPage = (): Page => ({
  id: uuidv4(),
  name: "Page 1",
  elements: [],
  background: "#ffffff",
});

// Generate data URL images for stress test (more reliable than external services)
const generatePlaceholderImage = (color: string, text: string): string => {
  const canvas = document.createElement("canvas");
  canvas.width = 100;
  canvas.height = 100;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Fill background
    ctx.fillStyle = `#${color}`;
    ctx.fillRect(0, 0, 100, 100);

    // Add text
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 50, 50);
  }

  return canvas.toDataURL();
};

// Sample images for stress test
const SAMPLE_IMAGES = [
  generatePlaceholderImage("FF6B6B", "1"),
  generatePlaceholderImage("4ECDC4", "2"),
  generatePlaceholderImage("45B7D1", "3"),
  generatePlaceholderImage("96CEB4", "4"),
  generatePlaceholderImage("FFEAA7", "5"),
  generatePlaceholderImage("DDA0DD", "6"),
  generatePlaceholderImage("98D8C8", "7"),
  generatePlaceholderImage("F7DC6F", "8"),
  generatePlaceholderImage("BB8FCE", "9"),
  generatePlaceholderImage("85C1E9", "10"),
];

const SAMPLE_TEXTS = [
  "Hello World",
  "Konva.js",
  "React Canvas",
  "Stress Test",
  "Performance",
  "Graphics",
  "Interactive",
  "Scalable",
  "Vector",
  "Animation",
  "Editor",
  "Designer",
  "Creative",
  "Digital",
  "Modern",
  "Beautiful",
  "Responsive",
  "Dynamic",
  "Flexible",
  "Powerful",
];

export const useCanvasStore: any = create<CanvasStore>()(
  subscribeWithSelector<CanvasStore>((set, get) => ({
    // Initial state
    pages: [createInitialPage()],
    currentPageId: "",
    selectedElementId: null,
    tool: "select",
    zoom: 1,
    stagePosition: { x: 0, y: 0 },
    stageSize: { width: 800, height: 600 },
    // History state
    history: [],
    historyIndex: -1,
    maxHistorySize: 50,

    // Page management
    addPage: (name?: string) => {
      const newPage: Page = {
        id: uuidv4(),
        name: name || `Page ${get().pages.length + 1}`,
        elements: [],
        background: "#ffffff",
      };
      set((state) => ({
        pages: [...state.pages, newPage],
        currentPageId: newPage.id,
      }));
    },

    deletePage: (pageId: string) => {
      const { pages, currentPageId } = get();
      if (pages.length <= 1) return; // Don't delete the last page

      const newPages = pages.filter((page) => page.id !== pageId);
      const newCurrentPageId =
        currentPageId === pageId ? newPages[0].id : currentPageId;

      set({
        pages: newPages,
        currentPageId: newCurrentPageId,
        selectedElementId: null,
      });
    },

    setCurrentPage: (pageId: string) => {
      set({
        currentPageId: pageId,
        selectedElementId: null,
      });
    },

    renamePage: (pageId: string, name: string) => {
      set((state) => ({
        pages: state.pages.map((page) =>
          page.id === pageId ? { ...page, name } : page
        ),
      }));
    },

    // Element management
    addElement: (element: Omit<CanvasElement, "id">) => {
      const { pages, currentPageId, saveToHistory } = get();

      // Save current state to history before making changes
      saveToHistory();

      const newElement = {
        ...element,
        id: uuidv4(),
      } as CanvasElement;

      set({
        pages: pages.map((page) =>
          page.id === currentPageId
            ? { ...page, elements: [...page.elements, newElement] }
            : page
        ),
        selectedElementId: newElement.id,
      });
    },

    updateElement: (elementId: string, updates: Partial<CanvasElement>) => {
      const { pages, currentPageId } = get();

      set({
        pages: pages.map((page) =>
          page.id === currentPageId
            ? {
                ...page,
                elements: page.elements.map((element) =>
                  element.id === elementId
                    ? ({ ...element, ...updates } as CanvasElement)
                    : element
                ),
              }
            : page
        ),
      });
    },

    deleteElement: (elementId: string) => {
      const { pages, currentPageId, saveToHistory } = get();

      // Save current state to history before making changes
      saveToHistory();

      set({
        pages: pages.map((page) =>
          page.id === currentPageId
            ? {
                ...page,
                elements: page.elements.filter(
                  (element) => element.id !== elementId
                ),
              }
            : page
        ),
        selectedElementId: null,
      });
    },

    selectElement: (elementId: string | null) => {
      set({ selectedElementId: elementId });
    },

    // Tool management
    setTool: (tool: CanvasStore["tool"]) => {
      set({ tool, selectedElementId: null });
    },

    // Canvas management
    setZoom: (zoom: number) => {
      set({ zoom: Math.max(0.1, Math.min(5, zoom)) });
    },

    setStagePosition: (position: { x: number; y: number }) => {
      set({ stagePosition: position });
    },

    setStageSize: (size: { width: number; height: number }) => {
      set({ stageSize: size });
    },

    // Template and stress test
    applyStressTestTemplate: () => {
      const { pages, currentPageId, saveToHistory } = get();

      // Save current state to history before making changes
      saveToHistory();

      const elements: CanvasElement[] = [];

      // Add 500 text elements for stress test
      for (let i = 0; i < 500; i++) {
        const textElement: TextElement = {
          id: uuidv4(),
          type: "text",
          x: Math.random() * 1200,
          y: Math.random() * 800,
          text: SAMPLE_TEXTS[i % SAMPLE_TEXTS.length] + ` ${i + 1}`,
          fontSize: 12 + Math.random() * 20,
          fontFamily: "Arial",
          fill: `hsl(${Math.random() * 360}, 70%, 50%)`,
          rotation: Math.random() * 360,
          scaleX: 0.5 + Math.random() * 1.5,
          scaleY: 0.5 + Math.random() * 1.5,
          draggable: true,
        };
        elements.push(textElement);
      }

      // Add 500 image elements
      for (let i = 0; i < 500; i++) {
        const imageElement: ImageElement = {
          id: uuidv4(),
          type: "image",
          x: Math.random() * 1200,
          y: Math.random() * 800,
          width: 50 + Math.random() * 100,
          height: 50 + Math.random() * 100,
          src: SAMPLE_IMAGES[i % SAMPLE_IMAGES.length],
          rotation: Math.random() * 360,
          scaleX: 0.5 + Math.random() * 1.5,
          scaleY: 0.5 + Math.random() * 1.5,
          draggable: true,
        };
        elements.push(imageElement);
      }

      set({
        pages: pages.map((page) =>
          page.id === currentPageId
            ? {
                ...page,
                elements: [...page.elements, ...elements] as CanvasElement[],
              }
            : page
        ),
        selectedElementId: null,
      });
    },

    clearCanvas: () => {
      const { pages, currentPageId, saveToHistory } = get();

      // Save current state to history before making changes
      saveToHistory();

      set({
        pages: pages.map((page) =>
          page.id === currentPageId ? { ...page, elements: [] } : page
        ),
        selectedElementId: null,
      });
    },

    // History management
    saveToHistory: () => {
      const { pages, currentPageId, history, historyIndex, maxHistorySize } =
        get();
      const newHistoryState: HistoryState = {
        pages: JSON.parse(JSON.stringify(pages)), // Deep clone
        currentPageId,
      };

      // Remove any history after current index (when adding new state after undo)
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newHistoryState);

      // Limit history size
      if (newHistory.length > maxHistorySize) {
        newHistory.shift();
      } else {
        set({
          historyIndex: newHistory.length - 1,
        });
      }

      set({
        history: newHistory,
        historyIndex: newHistory.length - 1,
      });
    },

    undo: () => {
      const { history, historyIndex } = get();
      if (historyIndex > 0) {
        const prevState = history[historyIndex - 1];
        set({
          pages: JSON.parse(JSON.stringify(prevState.pages)), // Deep clone
          currentPageId: prevState.currentPageId,
          historyIndex: historyIndex - 1,
          selectedElementId: null,
        });
      }
    },

    redo: () => {
      const { history, historyIndex } = get();
      if (historyIndex < history.length - 1) {
        const nextState = history[historyIndex + 1];
        set({
          pages: JSON.parse(JSON.stringify(nextState.pages)), // Deep clone
          currentPageId: nextState.currentPageId,
          historyIndex: historyIndex + 1,
          selectedElementId: null,
        });
      }
    },

    canUndo: () => {
      const { historyIndex } = get();
      return historyIndex > 0;
    },

    canRedo: () => {
      const { history, historyIndex } = get();
      return historyIndex < history.length - 1;
    },

    // Observer pattern
    subscribe: (listener: () => void) => {
      const unsubscribe: any = useCanvasStore.subscribe(listener);
      return unsubscribe;
    },
  }))
);

// Initialize the first page and history
const store = useCanvasStore.getState();
if (store.pages.length > 0 && !store.currentPageId) {
  const firstPageId = store.pages[0].id;
  useCanvasStore.setState({
    currentPageId: firstPageId,
    history: [
      {
        pages: store.pages,
        currentPageId: firstPageId,
      },
    ],
    historyIndex: 0,
  });
}
