# Dino Runner

A lightweight browser-based endless runner inspired by the classic dinosaur game. Jump over obstacles, build your score, earn coins, and spend them on upgrades.

## Features

- Simple canvas-based runner gameplay
- Randomly generated obstacles
- Score and high-score tracking during a play session
- Coin rewards based on your score and coin multiplier
- Shop with a coin multiplier upgrade and a second life
- Keyboard, mouse, and touch controls

## How to Play

1. Select **Play** from the home screen.
2. Jump over obstacles to keep playing and increase your score.
3. After a collision, choose **Retry** or return **Home**.
4. Visit the **Shop** to spend coins on upgrades.

### Controls

- **Spacebar** — jump
- **Mouse click** — jump
- **Touch** — jump

## Run Locally

No build step or package installation is needed. You can open `index.html` in a browser, or serve the project with Python:

```powershell
py serve.py
```

Then open [http://localhost:8000](http://localhost:8000).

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Game menus, shop, and canvas |
| `style.css` | Layout and visual styling |
| `Script.js` | Game logic, controls, obstacles, and shop |
| `serve.py` | Small Python web server for local play |

## Notes

- Coins, upgrades, and the high score are kept in memory and reset when the page is reloaded.
