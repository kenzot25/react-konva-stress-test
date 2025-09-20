export interface TextElement {
  id: string;
  type: "text";
  x: number;
  y: number;
  text: string;
  fontSize: number;
  fontFamily: string;
  fill: string;
  rotation: number;
  scaleX: number;
  scaleY: number;
  draggable: boolean;
}

export interface ImageElement {
  id: string;
  type: "image";
  x: number;
  y: number;
  width: number;
  height: number;
  src: string;
  rotation: number;
  scaleX: number;
  scaleY: number;
  draggable: boolean;
}

export type CanvasElement = TextElement | ImageElement;

export interface Page {
  id: string;
  name: string;
  elements: CanvasElement[];
  background: string;
}

export interface HistoryState {
  pages: Page[];
  currentPageId: string;
}

export interface CanvasState {
  pages: Page[];
  currentPageId: string;
  selectedElementId: string | null;
  tool: "select" | "text" | "image";
  zoom: number;
  stagePosition: { x: number; y: number };
  stageSize: { width: number; height: number };
  // History management
  history: HistoryState[];
  historyIndex: number;
  maxHistorySize: number;
}

export interface CanvasActions {
  // Page management
  addPage: (name?: string) => void;
  deletePage: (pageId: string) => void;
  setCurrentPage: (pageId: string) => void;
  renamePage: (pageId: string, name: string) => void;

  // Element management
  addElement: (element: Omit<CanvasElement, "id">) => void;
  updateElement: (elementId: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (elementId: string) => void;
  selectElement: (elementId: string | null) => void;

  // Tool management
  setTool: (tool: CanvasState["tool"]) => void;

  // Canvas management
  setZoom: (zoom: number) => void;
  setStagePosition: (position: { x: number; y: number }) => void;
  setStageSize: (size: { width: number; height: number }) => void;

  // Template and stress test
  applyStressTestTemplate: () => void;
  clearCanvas: () => void;

  // History management
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  saveToHistory: () => void;

  // Observer pattern
  subscribe: (listener: () => void) => () => void;
}

export type CanvasStore = CanvasState & CanvasActions;
