# Tic-Tac-Toe

A classic, responsive Tic-Tac-Toe web application built with vanilla JavaScript, semantic HTML5, and modern CSS. This project focuses on object-oriented programming principles in JavaScript, avoiding global scope pollution through Factory Functions and the Module Pattern (IIFE), clean separation of concerns between game logic and DOM rendering, and interactive state management.

Part of [The Odin Project](https://www.theodinproject.com) (JavaScript Course).

---

## 📷 Preview

![Tic-Tac-Toe Preview](./assets/images/preview.png)

> **Live Demo:** [View Live Site](https://janf1997-sys.github.io/odin-tic-tac-toe/)

---

## 🛠️ Features & Learning Goals

- **Modular Architecture & Scope Encapsulation:**
  - Minimal global code using **Factory Functions** for dynamic objects (e.g., `Player`).
  - **Module Pattern (IIFE)** for single-instance objects (`Gameboard`, `displayController`, `gameController`) to enforce strict encapsulation and public/private API separation.
- **Pure Game Logic & State Management:**
  - Gameboard state encapsulated within a 1D array (`['', '', '', ...]`).
  - Internal win/tie evaluation algorithms checking all 8 winning combinations (horizontal, vertical, diagonal) independent of the DOM.
  - Turn switching and state validation preventing overwriting existing marks or playing after game completion.
- **Decoupled DOM & Display Controller:**
  - Complete separation between core game state and UI rendering logic.
  - Event-driven board updates mapping user clicks directly to array indices.
- **Customizable Player Setup & UI Controls:**
  - Player name input fields with live scoreboard updates.
  - Dynamic status banner displaying current player turns and win/tie announcements.
  - Restart/Reset button to reinitialize game state without full page reloads.

---

## 📁 Project Structure

```text
odin-tic-tac-toe/
├── assets/
│   ├── fonts/
│   └── images/
│       └── preview.png
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🚀 Tech Stack

- **HTML5:** Semantic markup, accessible form controls, and structured container elements.
- **CSS3:** Modern Flexbox and CSS Grid layouts, CSS Custom Properties (variables), transitions, and responsive mobile-first design.
- **JavaScript (ES6+):** Factory functions, IIFEs (Module Pattern), Closures, DOM Manipulation, and Event Listeners.
- **Tooling:** Git/GitHub, GitHub Pages, VS Code / Live Server.

---

## ⚙️ Local Development

1. **Clone the repository:**

   ```bash
   git clone https://github.com/janf1997-sys/odin-tic-tac-toe.git
   cd odin-tic-tac-toe
   ```

2. **Run locally:**
   - Open the directory in **VS Code**.
   - Start with **Live Server** (`Go Live`) directly from the project root or open `index.html` in your browser.

---

## 📄 License

- Code: [MIT License](LICENSE)
