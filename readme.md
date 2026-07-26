# Whack A Mole 🐹

A fast-paced, responsive browser game built using pure HTML, CSS, and JavaScript. Test your reflexes by whacking the hamster before the time runs out!

---

## 🎮 How to Play

1. **Select Difficulty:** Choose your speed from **EASY**, **MEDIUM**, or **DIFFICULT**.
2. **Start the Game:** Click the **PLAY** button to reveal the board and start the 3-second countdown.
3. **Whack the Hamster:** Click on the hamster (🐹) whenever it pops up in the 3x3 grid to gain +10 points.
4. **Beat Your Record:** You have 30 seconds to score as many points as possible and set a new high score!

---

## ✨ Features

* **Multiple Difficulty Levels:**
* **Easy:** Moles spawn every 2 seconds (2000ms).
* **Medium:** Moles spawn every 1.5 seconds (1500ms).
* **Difficult:** Moles spawn every 0.8 seconds (800ms).


* **Countdown Timer:** Includes a 3-second delay before gameplay starts so players can get ready.
* **Persistent High Scores:** Saves your highest score locally using `localStorage`.
* **Fully Responsive Design:** Custom media queries and grid styles optimized for mobile, tablet, and desktop viewports.
* **Modern UI:** Futuristic neon aesthetics using Google Fonts (`Orbitron`, `Roboto`) and glassmorphism styling.

---

## 🛠️ Built With

* **HTML5:** Semantic elements for structure.
* **CSS3:** Custom styles, CSS Grid, Flexbox, media queries, and Google Fonts imports.
* **JavaScript (ES6):** Vanilla JS DOM manipulation, event listeners, and dynamic timer intervals.

---

## 📂 Project Structure

```text
├── index.html    # Main structure of the application
├── style.css     # UI styles and responsive layouts
└── index.js      # Game logic, state management, and event handling

```