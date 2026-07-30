# Block Breaker

A classic **Block Breaker** game built with **HTML, CSS, and JavaScript**. Control the paddle, bounce the ball, destroy every brick, and beat the timer before it reaches zero.

## Preview

The game includes:

- 🎮 Smooth paddle movement
- 🧱 5 × 8 brick layout
- ⚽ Ball physics and collision detection
- ❤️ Lives system
- ⏱ Countdown timer
- 🏆 Win and Game Over screens
- ⏸ Pause / Resume functionality

> Built without any external libraries—only vanilla JavaScript.

---

## Features

- Responsive game loop using `requestAnimationFrame`
- Delta-time movement for consistent gameplay
- Brick collision detection
- Paddle collision with bounce angles
- Score tracking
- Countdown timer
- Pause and restart system
- Win detection when all bricks are destroyed

---

## Controls

| Key | Action |
|------|--------|
| ← | Move paddle left |
| → | Move paddle right |
| Space | Launch the ball |
| P | Pause / Resume |

---

## Project Structure

```text
.
├── index.html
├── style.css
└── scripting.js
```

---

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6)

---

## How to Run

Clone the repository:

```bash
git clone <repository-url>
```

Open the project folder and start a local server.

Example using Python:

```bash
python3 -m http.server
```

Then visit:

```
http://localhost:8000
```

---

## Gameplay

- Destroy every brick to win.
- Don't let the ball fall below the paddle.
- You have **3 lives**.
- The timer counts down during gameplay.
- Reach **0 seconds** and the game ends.

---

## Contributors

### Houssam Zmarrou (hzmarrou)

GitHub: https://github.com/frigoDz/

### Zineb El Baz (zelbaz)

GitHub: https://github.com/zel-baz

---

## License

This project was developed for educational purposes.
