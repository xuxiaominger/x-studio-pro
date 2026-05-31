import React from "react";
import ReactDOM from "react-dom/client";
import App from "../App";
import { initShadowEditor } from "../editor/shadow-editor";
const inject = () => {
    // Check if already injected — if so, clean up first
    const existingRoot = document.getElementById("x-studio-pro-root");
    if (existingRoot) {
        // Already injected on this page, skip
        return;
    }
    const isX = window.location.hostname === "x.com" ||
        window.location.hostname === "twitter.com";
    if (!isX)
        return;
    // Create shadow DOM root
    const root = document.createElement("div");
    root.id = "x-studio-pro-root";
    document.body.appendChild(root);
    const shadow = root.attachShadow({ mode: "open" });
    // Inject styles
    const style = document.createElement("style");
    style.textContent = getStyles();
    shadow.appendChild(style);
    const appRoot = document.createElement("div");
    appRoot.id = "x-studio-app";
    shadow.appendChild(appRoot);
    // Mount React app
    ReactDOM.createRoot(appRoot).render(React.createElement(React.StrictMode, null, React.createElement(App)));
    // Initialize shadow editor
    setTimeout(() => initShadowEditor(), 1000);
};
// Inline styles (no external CSS files needed)
function getStyles() {
    return `
:host {
  all: initial;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 360px;
  z-index: 2147483647;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #e2e8f0;
  pointer-events: none;
}
:host * {
  pointer-events: auto;
  box-sizing: border-box;
}
.x-studio-panel {
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(24px) saturate(1.8);
  -webkit-backdrop-filter: blur(24px) saturate(1.8);
  border-right: 1px solid rgba(255,255,255,0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 4px 0 32px rgba(0,0,0,0.5);
  animation: x-slide-in 0.25s ease-out;
}
@keyframes x-slide-in {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}
.x-studio-top { flex: 3; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.x-studio-top::-webkit-scrollbar { width: 3px; }
.x-studio-top::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
.x-studio-bottom { flex: 1; min-height: 160px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; overflow: hidden; }
.x-studio-ai-panel { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.x-studio-ai-panel:first-child { border-right: 1px solid rgba(255,255,255,0.08); }
.x-studio-section { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; overflow: hidden; }
.x-studio-section-header { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; cursor: pointer; user-select: none; font-size: 12px; font-weight: 600; color: #e2e8f0; transition: background 0.15s; }
.x-studio-section-header:hover { background: rgba(255,255,255,0.05); }
.x-studio-section-body { padding: 8px; }
.x-studio-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.x-studio-item { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 8px; cursor: pointer; transition: all 0.15s; font-size: 11px; color: #6b7280; border: 1px solid transparent; }
.x-studio-item:hover { background: rgba(99,102,241,0.1); border-color: rgba(99,102,241,0.2); color: #e2e8f0; }
.x-studio-item-icon { font-size: 16px; width: 24px; text-align: center; }
.x-studio-item-label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.x-studio-header { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.08); }
.x-studio-logo { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; background: linear-gradient(135deg, #6366f1, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.x-studio-icon-btn { width: 24px; height: 24px; border-radius: 6px; border: none; background: transparent; color: #6b7280; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 12px; transition: all 0.15s; }
.x-studio-icon-btn:hover { background: rgba(255,255,255,0.08); color: #e2e8f0; }
.x-studio-chat-header { display: flex; align-items: center; gap: 6px; padding: 8px 10px; font-size: 11px; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.08); }
.x-studio-chat-messages { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
.x-studio-chat-messages::-webkit-scrollbar { width: 3px; }
.x-studio-chat-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
.x-studio-chat-input { display: flex; gap: 4px; padding: 6px; border-top: 1px solid rgba(255,255,255,0.08); }
.x-studio-chat-input input { flex: 1; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; padding: 6px 8px; color: white; font-size: 11px; outline: none; }
.x-studio-chat-input input:focus { border-color: #6366f1; }
.x-studio-chat-input button { background: #6366f1; border: none; border-radius: 6px; padding: 4px 10px; color: white; cursor: pointer; font-size: 10px; font-weight: 500; }
.x-studio-chat-input button:hover { background: #818cf8; }
.x-studio-message { padding: 6px 8px; border-radius: 8px; font-size: 10px; line-height: 1.5; }
.x-studio-message.user { background: rgba(99,102,241,0.15); align-self: flex-end; }
.x-studio-message.assistant { background: rgba(255,255,255,0.04); align-self: flex-start; }
.x-studio-bg-preview { width: 100%; height: 60px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 9px; color: rgba(255,255,255,0.5); cursor: pointer; border: 2px solid transparent; transition: all 0.2s; }
.x-studio-bg-preview:hover { transform: scale(1.02); }
.x-studio-bg-preview.active { border-color: #6366f1; }
.x-studio-score-ring { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; font-family: monospace; }
  `.trim();
}
// Check if we're on X/Twitter
const checkAndInject = () => {
    if (window.location.hostname === "x.com" ||
        window.location.hostname === "twitter.com") {
        // Delay to let X's page load
        setTimeout(inject, 1500);
    }
};
checkAndInject();
// Watch for SPA route changes — clean up and re-inject on navigation
let lastUrl = location.href;
let spaTimer = null;
new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
        lastUrl = url;
        // Properly clean up existing instance before re-injecting
        const existingRoot = document.getElementById("x-studio-pro-root");
        if (existingRoot) {
            document.body.removeChild(existingRoot);
        }
        if (spaTimer)
            clearTimeout(spaTimer);
        spaTimer = setTimeout(checkAndInject, 800);
    }
}).observe(document, { subtree: true, childList: true });
