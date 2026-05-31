"use client";
import { useState, useEffect, useRef, useCallback } from "react";

type TimerState = "idle" | "running" | "paused";

export default function PomodoroTimer() {
  const [state, setState] = useState<TimerState>("idle");
  const [secondsLeft, setSecondsLeft] = useState(60 * 60); // 1 hour default
  const [mode, setMode] = useState<"work" | "break">("work");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [show, setShow] = useState(false);

  const totalSeconds = mode === "work" ? 60 * 60 : 5 * 60; // 1h work / 5m break

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    setState("running");
    clearTimer();
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Timer complete
          clearTimer();
          setState("idle");
          // Auto switch mode
          setMode((m) => (m === "work" ? "break" : "work"));
          setSecondsLeft(mode === "work" ? 5 * 60 : 60 * 60);
          // Notify
          if (typeof chrome !== "undefined" && chrome.notifications) {
            chrome.notifications.create({
              type: "basic",
              iconUrl: chrome.runtime?.getURL?.("icons/icon48.png") || "",
              title: "⏰ X Studio Pro",
              message: mode === "work" ? "工作1小时！休息一下吧 🌿" : "休息结束！继续工作 💪",
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer, mode]);

  const pause = useCallback(() => {
    clearTimer();
    setState("paused");
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setState("idle");
    setSecondsLeft(totalSeconds);
  }, [clearTimer, totalSeconds]);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  const progress = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;

  if (!show) {
    return (
      <button
        onClick={() => setShow(true)}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: "#6b7280", fontSize: 11, padding: "2px 4px",
        }}
        title="显示计时器"
      >
        ⏱
      </button>
    );
  }

  return (
    <div
      style={{
        padding: "6px 8px", margin: "0 6px 4px",
        borderRadius: 8, background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 10 }}>⏱</span>
          <span style={{ fontSize: 9, fontWeight: 600, color: mode === "work" ? "#818cf8" : "#34d399" }}>
            {mode === "work" ? "工作中" : "休息中"}
          </span>
        </div>
        <button
          onClick={() => { reset(); setShow(false); }}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#6b7280", fontSize: 9, padding: 0 }}
        >
          ✕
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,0.06)", marginBottom: 4, overflow: "hidden" }}>
        <div
          style={{
            height: "100%", borderRadius: 2,
            width: `${progress}%`,
            background: mode === "work"
              ? "linear-gradient(90deg, #6366f1, #818cf8)"
              : "linear-gradient(90deg, #34d399, #6ee7b7)",
            transition: "width 1s linear",
          }}
        />
      </div>

      {/* Time + Controls */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "monospace", color: "white", letterSpacing: 1 }}>
          {formatTime(secondsLeft)}
        </span>
        <div style={{ display: "flex", gap: 4 }}>
          {state === "idle" || state === "paused" ? (
            <button onClick={start} style={btnStyle}>
              ▶
            </button>
          ) : (
            <button onClick={pause} style={btnStyle}>
              ⏸
            </button>
          )}
          <button onClick={reset} style={btnStyle}>
            ↺
          </button>
        </div>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)", border: "none",
  borderRadius: 4, cursor: "pointer", fontSize: 10,
  padding: "2px 6px", color: "#9ca3af", lineHeight: 1,
};
