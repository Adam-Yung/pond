# src/editions/halo/useVisualViewport.js

On touch devices the hook follows the visible height and vertical offset during keyboard resize or browser panning. It updates the app so dialogs outside the launcher use the same geometry. Pinch zoom remains browser-controlled. After layout the active settings input scrolls into view. The hook removes listeners and styles when the layout changes.

Reviewed: 7fdfe571
