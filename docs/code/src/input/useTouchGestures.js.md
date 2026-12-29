# src/input/useTouchGestures.js

Swipes per view. Focusing the field happens inside the touch handler, the only place a mobile browser lets the keyboard open. Swipes that start in a scrollable panel are left to it.

`SWIPE_ACTS` maps view and direction to an act, `RUN` carries the act out. The finger's starting point lives in a `touch` object
shared by the start, end and cancel listeners.

Swipe left on open water to focus search or up to browse pins. Horizontal swipes page through sites. Down closes the catalog or hides the keyboard during a search. Right clears a search. Text editors and scrollable results keep their native gestures.

Reviewed: f0c3f57e
