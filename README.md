# Konva Canvas Editor with Stress Testing

A React web application for canvas editing using Konva.js, React-Konva, and Zustand with observer pattern. Features multiple pages, text/image editing, zooming, and stress testing capabilities.

## Features

- **Canvas Editor**: Interactive canvas with Konva.js integration
- **Multiple Pages**: Create, delete, rename, and navigate between multiple canvas pages
- **Text & Image Tools**: Add and edit text elements and images
- **Zooming & Panning**: Mouse wheel zoom and canvas panning
- **Stress Test**: Apply a template with 100 images and 100 text elements
- **State Management**: Zustand store with observer pattern
- **Responsive UI**: Modern UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

### Basic Operations

1. **Select Tool**: Click the "Select" button to select and move elements
2. **Text Tool**: Click "Text" and then click on the canvas to add text
3. **Image Tool**: Click "Add Image" to upload and add images
4. **Zoom**: Use mouse wheel to zoom in/out, or use +/- buttons
5. **Pan**: Hold and drag the canvas when in select mode

### Page Management

- **Add Page**: Click the "+ Add Page" button in the sidebar
- **Switch Pages**: Click on any page in the sidebar
- **Rename Page**: Double-click on a page name to rename it
- **Delete Page**: Click the trash icon next to a page (requires multiple pages)

### Element Properties

- Select any element to see its properties in the toolbar
- Modify position, rotation, size, color, and text content
- Use the transformer handles to resize and rotate elements

### Stress Testing

Click the "Stress Test (200 Elements)" button to add:

- 100 randomly positioned and styled text elements
- 100 randomly positioned and styled image elements

This is useful for testing performance with many elements on the canvas.

## Technical Details

### Architecture

- **React**: UI framework
- **Konva.js/React-Konva**: Canvas rendering and manipulation
- **Zustand**: State management with observer pattern
- **React Router**: Navigation between pages
- **Tailwind CSS**: Styling
- **TypeScript**: Type safety

### Performance Optimizations

- GPU acceleration for canvas rendering
- Efficient state updates with Zustand
- Optimized image loading and caching
- Transform optimizations for smooth interactions

### State Management

The application uses Zustand with the observer pattern for state management:

```typescript
// Subscribe to store changes
const unsubscribe = useCanvasStore.subscribe(() => {
  // Handle state changes
});
```

### File Structure

```
src/
├── components/
│   ├── CanvasEditor.tsx    # Main canvas component
│   ├── Toolbar.tsx         # Top toolbar with tools and properties
│   └── PageNavigator.tsx   # Sidebar for page management
├── store/
│   ├── types.ts           # TypeScript type definitions
│   └── canvasStore.ts     # Zustand store with observer pattern
├── App.tsx                # Main application component
├── App.css               # Application styles
├── index.tsx             # React entry point
└── index.css             # Global styles
```

## Development

### Building for Production

```bash
npm run build
```

### Testing

```bash
npm test
```

## Browser Compatibility

- Chrome (recommended for best performance)
- Firefox
- Safari
- Edge

## Performance Notes

- Use browser dev tools to monitor FPS during stress tests
- The application is optimized for handling hundreds of elements
- Zoom and pan operations are hardware accelerated
- Image loading is optimized with caching

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
