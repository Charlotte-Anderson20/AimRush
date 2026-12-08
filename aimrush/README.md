
# AimRush — Click Accuracy & Speed Test

AimRush is a fast-paced aim training game built with React and Vite. Test your clicking accuracy, reaction speed, and consistency by hitting randomly positioned targets before time runs out.

Challenge yourself across three difficulty levels, track your performance, and improve your personal best!

## ✨ Features

- **30 Targets Per Round** — Complete 30 targets to finish a game.
- **Three Difficulty Levels**
  - Easy — 66px targets (Relaxed)
  - Normal — 48px targets (Balanced)
  - Hard — 32px targets (Precision)
- **Adaptive Mode** — Targets gradually shrink as you progress.
- **Random Target Positions** — Targets appear at random positions inside the playable area.
- **Accurate Timing** — Uses the browser's high-resolution `performance.now()` timer.
- **Mouse & Touch Support** — Play on desktop, tablets, and mobile devices.
- **Miss Detection** — Empty-area clicks are recorded as misses.
- **Performance Statistics**
  - Total completion time
  - Average target acquisition time
  - Fastest hit
  - Slowest hit
  - Missed clicks
  - Accuracy percentage
  - Targets completed
  - Selected difficulty
- **Personal Best** — Your best completion time is saved using browser `localStorage`.
- **Restart Functionality** — Start another round whenever you want.
- **Responsive Interface** — Designed for desktop and mobile screens.
- **Live Game Statistics** — Track your progress while playing.

## 🎮 How to Play

1. Open AimRush in your browser.
2. Select your preferred difficulty.
3. Enable Adaptive Mode if you want an extra challenge.
4. Click the **Start Game** button.
5. A target will appear at a random position.
6. Click or tap the target as quickly as possible.
7. Hit all 30 targets to complete the challenge.
8. Review your results and try to beat your personal best!

**Tip:** Avoid clicking outside the target. Missed clicks are recorded and affect your accuracy.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | UI development and component management |
| JavaScript | Game logic and interactions |
| Vite | Development server and build tool |
| CSS3 | Styling, animations, and responsive layout |
| HTML5 | Application structure |
| Browser Performance API | High-resolution timing |
| LocalStorage | Saving personal best records |

## 📁 Project Structure

```text
aimrush/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

*Your actual project structure may differ depending on your implementation.*

## 🚀 Getting Started

Follow these steps to run AimRush locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) — preferably an active LTS version.
- npm — included with Node.js.
- Git (optional).

Check your installed versions:

```bash
node -v
npm -v
```

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/aimrush.git
```

### 2. Navigate to the Project

```bash
cd aimrush
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Vite will display a local development URL, usually:

```text
http://localhost:5173/
```

Open the URL in your browser to play AimRush.

## 📜 Available Commands

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

The generated production files will be available in:

```text
dist/
```

To preview the production build locally:

```bash
npm run preview
```

## 📊 Game Performance

AimRush uses the browser's `performance.now()` API to measure timing with high resolution.

The game tracks individual target acquisition times and calculates performance statistics from actual gameplay sessions.

Personal best records are stored locally in the browser using `localStorage`.

**Note:** Personal best data is browser-specific. Clearing browser storage or using another browser may reset or hide your saved record.

## 📱 Responsive Design

AimRush is designed to work across different screen sizes:

- Desktop computers
- Laptops
- Tablets
- Mobile phones

Both mouse and touchscreen interactions are supported.

## 🔮 Future Improvements

Possible features for future versions:

- Global leaderboard with verified game sessions
- More difficulty modes
- Additional target styles
- Sound effects and background music
- Detailed performance history
- Advanced aim training statistics
- Customizable game settings

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

## 📄 License

This project is available for personal and educational use. Add a license file if you intend to distribute it under a specific open-source license.

---

<p align="center">
  <strong>Aim fast. Stay focused. Beat your best.</strong>
  <br />
  Powered by Codyza
</p>