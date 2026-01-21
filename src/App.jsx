import { useRef, useState } from "react";

export default function App() {
  const startRef = useRef(0);
  const elapsedRef = useRef(0);
  const rafRef = useRef(null);

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  function update() {
    const now = performance.now();
    const total = elapsedRef.current + (now - startRef.current);
    setTime(total);
    rafRef.current = requestAnimationFrame(update);
  }

  function start() {
    if (running) return;
    setRunning(true);
    startRef.current = performance.now();
    rafRef.current = requestAnimationFrame(update);
  }

  function stop() {
    if (!running) return;
    setRunning(false);
    cancelAnimationFrame(rafRef.current);
    elapsedRef.current += performance.now() - startRef.current;
  }

  function reset() {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    elapsedRef.current = 0;
    setTime(0);
  }

  const hours = Math.floor(time / 3600000);
  const minutes = Math.floor((time % 3600000) / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const millis = Math.floor(time % 1000);

  return (
    <div style={styles.container}>
      <div style={styles.timer}>
        <span>{String(hours).padStart(2, "0")}</span>:
        <span>{String(minutes).padStart(2, "0")}</span>:
        <span>{String(seconds).padStart(2, "0")}</span>
        <span style={styles.ms}>.{String(millis).padStart(3, "0")}</span>
      </div>

      <div style={styles.buttons}>
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#0d1117",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
  },

  timer: {
    fontSize: "clamp(3rem, 8vw, 6rem)", // responsive resolution
    letterSpacing: "0.08em",
    fontVariantNumeric: "tabular-nums", // prevents digit jumping
    marginBottom: "40px"
  },

  ms: {
    fontSize: "0.5em",
    opacity: 0.8
  },

  buttons: {
    display: "flex",
    gap: "16px"
  }
};
