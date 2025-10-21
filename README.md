# Tic-Tac-Toe

A simple, accessible Tic-Tac-Toe game built with vanilla HTML, CSS, and modern JavaScript (ES modules).

Features
- Keyboard accessible (arrow keys + Enter/Space)
- Undo and Restart controls
- Persistent score during page session
- Responsive layout and basic focus styles

How to run
1. Open `index.html` in a browser, or run a local static server from the project folder:

```bash
# from project root
python3 -m http.server 8000
# then open http://localhost:8000
```

Notes
- This is intentionally small and dependency-free. It follows simple separation of concerns: markup in `index.html`, styles in `styles.css`, and logic in `app.js`.
- For production, consider adding tests and bundling if desired.
