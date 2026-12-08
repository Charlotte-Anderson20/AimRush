
import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

const TOTAL_TARGETS = 30;

const MODES = {
  Easy: { size: 66, label: "Relaxed", color: "easy" },
  Normal: { size: 48, label: "Balanced", color: "normal" },
  Hard: { size: 32, label: "Precision", color: "hard" },
};

const getBest = () => {
  try {
    return JSON.parse(localStorage.getItem("aimrush_best")) || {};
  } catch {
    return {};
  }
};

export default function App() {
  const arenaRef = useRef(null);
  const targetStartedAt = useRef(0);
  const gameStartedAt = useRef(0);
  const hitTimesRef = useRef([]);
  const finishedRef = useRef(false);

  const [mode, setMode] = useState("Normal");
  const [adaptive, setAdaptive] = useState(false);
  const [status, setStatus] = useState("ready");
  const [target, setTarget] = useState(null);
  const [hits, setHits] = useState([]);
  const [misses, setMisses] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [best, setBest] = useState(getBest);
  const [lastHit, setLastHit] = useState(null);

  const completed = hits.length;
  const accuracy =
    completed + misses === 0
      ? 100
      : (completed / (completed + misses)) * 100;

  const average =
    hits.length > 0
      ? hits.reduce((sum, value) => sum + value, 0) / hits.length
      : 0;

  const fastest = hits.length ? Math.min(...hits) : 0;
  const slowest = hits.length ? Math.max(...hits) : 0;

  const currentSize = adaptive
    ? Math.max(19, MODES[mode].size - Math.floor(completed / 5) * 5)
    : MODES[mode].size;

  const formatTime = (ms) => (ms / 1000).toFixed(2) + "s";

  const spawnTarget = useCallback((size) => {
    const arena = arenaRef.current;
    if (!arena) return;

    const rect = arena.getBoundingClientRect();
    const padding = 12;

    const maxX = Math.max(padding, rect.width - size - padding);
    const maxY = Math.max(padding, rect.height - size - padding);

    const x = padding + Math.random() * (maxX - padding);
    const y = padding + Math.random() * (maxY - padding);

    setTarget({ x, y, size, key: Math.random() });
    targetStartedAt.current = performance.now();
  }, []);

  const finishGame = useCallback((finalHits, finalMisses, startTime) => {
    if (finishedRef.current) return;

    finishedRef.current = true;
    const totalTime = performance.now() - startTime;

    setElapsed(totalTime);
    setStatus("finished");
    setTarget(null);

    const finalBest = getBest();
    const score = {
      time: totalTime,
      accuracy:
        finalHits.length + finalMisses === 0
          ? 100
          : (finalHits.length /
              (finalHits.length + finalMisses)) *
            100,
      average:
        finalHits.reduce((a, b) => a + b, 0) /
        Math.max(1, finalHits.length),
    };

    const old = finalBest[mode];

    if (!old || score.time < old.time) {
      finalBest[mode] = score;
      localStorage.setItem("aimrush_best", JSON.stringify(finalBest));
      setBest({ ...finalBest });
    }
  }, [mode]);

  const startGame = () => {
  hitTimesRef.current = [];
  finishedRef.current = false;

  setHits([]);
  setMisses(0);
  setElapsed(0);
  setLastHit(null);
  setStatus("playing");

  gameStartedAt.current = performance.now();

  requestAnimationFrame(() => {
    spawnTarget(currentSize);
  });
};

  
const handleHit = (e) => {
  e.stopPropagation();

  if (status !== "playing" || !target || finishedRef.current) return;

  const now = performance.now();
  const reaction = now - targetStartedAt.current;

  const nextHits = [...hitTimesRef.current, reaction];
  hitTimesRef.current = nextHits;

  setHits(nextHits);
  setLastHit(reaction);

  if (nextHits.length >= TOTAL_TARGETS) {
    finishGame(nextHits, misses, gameStartedAt.current);
    return;
  }

  const nextSize = adaptive
    ? Math.max(
        19,
        MODES[mode].size - Math.floor(nextHits.length / 5) * 5
      )
    : MODES[mode].size;

  spawnTarget(nextSize);
};


  const handleMiss = () => {
    if (status !== "playing" || finishedRef.current) return;
    setMisses((previous) => previous + 1);
  };

  // High-resolution live game timer
  useEffect(() => {
    if (status !== "playing") return;

    let frame;

    const update = () => {
      setElapsed(performance.now() - gameStartedAt.current);
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [status]);

  // Keep the target inside the arena when the window resizes
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const observer = new ResizeObserver(() => {
      setTarget((previous) => {
        if (!previous) return previous;

        const rect = arena.getBoundingClientRect();
        const padding = 12;

        return {
          ...previous,
          x: Math.max(
            padding,
            Math.min(previous.x, rect.width - previous.size - padding)
          ),
          y: Math.max(
            padding,
            Math.min(previous.y, rect.height - previous.size - padding)
          ),
        };
      });
    });

    observer.observe(arena);
    return () => observer.disconnect();
  }, []);

  const personalBest = best[mode];

  return (
    <main className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">
            <i className="fa-solid fa-crosshairs" />
          </span>
          Aim<span>Rush</span>
        </a>

        <div className="nav-right">
          <span className="live-indicator">
            <span /> PERFORMANCE TRAINING
          </span>
        </div>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          REFLEXES. PRECISION. SPEED.
        </div>

        <h1>
          Train your aim.
          <br />
          <span>Beat your limits.</span>
        </h1>

        <p>
          Test your reaction speed and accuracy. Hit every target,
          chase your personal best, and become faster with every round.
        </p>
      </section>

      <section className="game-layout">
        <div className="game-main">
          <div className="game-heading">
            <div>
              <span className="section-label">THE CHALLENGE</span>
              <h2>Target practice</h2>
            </div>

            <div className="round-counter">
              <span>ROUND</span>
              <strong>{completed.toString().padStart(2, "0")}/{TOTAL_TARGETS}</strong>
            </div>
          </div>

          <div
            className={`arena ${status === "playing" ? "arena-active" : ""}`}
            ref={arenaRef}
            onPointerDown={handleMiss}
          >
            {status === "ready" && (
              <div className="arena-overlay">
                <div className="start-icon">
                  <i className="fa-solid fa-crosshairs" />
                </div>
                <h3>Ready to test your aim?</h3>
                <p>Press start when you're ready.</p>
                <button className="start-button" onClick={startGame}>
                  <i className="fa-solid fa-play" /> Start challenge
                </button>
              </div>
            )}

            {status === "playing" && (
              <>
                <div className="arena-top">
                  <span><i className="fa-solid fa-circle-dot" /> LIVE</span>
                  <span>{TOTAL_TARGETS - completed} TARGETS LEFT</span>
                </div>

                
                {target && (
                  <button
                    key={target.key}
                    className="target"
                    style={{
                      left: target.x,
                      top: target.y,
                      width: target.size,
                      height: target.size,
                    }}
                    onPointerDown={handleHit}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleHit(e);
                      }
                    }}
                    aria-label="Hit target"
                  >
                    <span className="target-ring" />
                    <span className="target-center" />
                  </button>
                )}


                {lastHit !== null && (
                  <div className="last-hit">
                    <i className="fa-solid fa-bolt" />
                    {Math.round(lastHit)} ms
                  </div>
                )}
              </>
            )}

            {status === "finished" && (
              <div className="arena-overlay result-overlay">
                <div className="success-icon">
                  <i className="fa-solid fa-trophy" />
                </div>
                <span className="section-label">CHALLENGE COMPLETED</span>
                <h3>Excellent work!</h3>
                <div className="result-time">{formatTime(elapsed)}</div>
                <p>You successfully hit all {TOTAL_TARGETS} targets.</p>
                <button className="start-button" onClick={startGame}>
                  <i className="fa-solid fa-rotate-right" /> Play again
                </button>
              </div>
            )}
          </div>

          <div className="arena-footer">
            <span><i className="fa-solid fa-mouse-pointer" /> Click or tap the target</span>
            <span><i className="fa-solid fa-crosshairs" /> Don't miss!</span>
          </div>
        </div>

        <aside className="sidebar">
          <div className="panel difficulty-panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">GAME SETTINGS</span>
                <h3>Difficulty</h3>
              </div>
              <i className="fa-solid fa-sliders" />
            </div>

            <div className="difficulty-options">
              {Object.entries(MODES).map(([name, data]) => (
                <button
                  key={name}
                  className={`difficulty-option ${mode === name ? "selected" : ""}`}
                  onClick={() => status !== "playing" && setMode(name)}
                  disabled={status === "playing"}
                >
                  <span className={`difficulty-dot ${data.color}`} />
                  <span className="difficulty-text">
                    <strong>{name}</strong>
                    <small>{data.label}</small>
                  </span>
                  {mode === name && <i className="fa-solid fa-check" />}
                </button>
              ))}
            </div>

            <div className="adaptive-option">
              <div>
                <strong>Adaptive challenge</strong>
                <small>Targets shrink as you progress</small>
              </div>
              <button
                className={`toggle ${adaptive ? "on" : ""}`}
                onClick={() => status !== "playing" && setAdaptive(!adaptive)}
                disabled={status === "playing"}
                aria-label="Toggle adaptive challenge"
                aria-pressed={adaptive}
              >
                <span />
              </button>
            </div>
          </div>

          <div className="panel stats-panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">LIVE PERFORMANCE</span>
                <h3>Your statistics</h3>
              </div>
              <i className="fa-solid fa-chart-line" />
            </div>

            <div className="main-stat">
              <span>COMPLETION TIME</span>
              <strong>{formatTime(elapsed)}</strong>
            </div>

            <div className="stats-grid">
              <div className="stat-box">
                <span>AVERAGE HIT</span>
                <strong>{average ? Math.round(average) + " ms" : "--"}</strong>
              </div>
              <div className="stat-box">
                <span>ACCURACY</span>
                <strong>{accuracy.toFixed(1)}%</strong>
              </div>
              <div className="stat-box">
                <span>FASTEST HIT</span>
                <strong>{fastest ? Math.round(fastest) + " ms" : "--"}</strong>
              </div>
              <div className="stat-box">
                <span>SLOWEST HIT</span>
                <strong>{slowest ? Math.round(slowest) + " ms" : "--"}</strong>
              </div>
              <div className="stat-box">
                <span>TARGETS HIT</span>
                <strong>{completed}/{TOTAL_TARGETS}</strong>
              </div>
              <div className="stat-box">
                <span>MISSED CLICKS</span>
                <strong className="miss-value">{misses}</strong>
              </div>
            </div>
          </div>

          <div className="panel best-panel">
            <div className="best-icon">
              <i className="fa-solid fa-trophy" />
            </div>
            <div>
              <span className="section-label">PERSONAL BEST · {mode.toUpperCase()}</span>
              <strong>
                {personalBest ? formatTime(personalBest.time) : "--"}
              </strong>
              <small>
                {personalBest
                  ? `${personalBest.accuracy.toFixed(1)}% accuracy`
                  : "Complete a round to set your record"}
              </small>
            </div>
          </div>
        </aside>
      </section>

      <section className="bottom-info">
        <div>
          <i className="fa-solid fa-bullseye" />
          <span><strong>{TOTAL_TARGETS} Targets</strong><small>Every round</small></span>
        </div>
        <div>
          <i className="fa-solid fa-stopwatch" />
          <span><strong>High Precision</strong><small>Real-time measurement</small></span>
        </div>
        <div>
          <i className="fa-solid fa-mobile-screen-button" />
          <span><strong>Any Device</strong><small>Mouse & touch support</small></span>
        </div>
        <div>
          <i className="fa-solid fa-floppy-disk" />
          <span><strong>Local Records</strong><small>Saved on your device</small></span>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#">AimRush</a>
        <span>Train harder. React faster. Aim better.</span>
        <strong>Powered by Codyza</strong>
      </footer>
    </main>
  );
}
