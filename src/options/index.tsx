import React from "react";
import ReactDOM from "react-dom/client";

function OptionsPage() {
  const [keys, setKeys] = React.useState({
    openai: "",
    grok: "",
    gemini: "",
    deepseek: "",
  });
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    chrome.storage.local.get("apiKeys").then((r) => {
      const k = r.apiKeys || {};
      setKeys({ openai: k.openai || "", grok: k.grok || "", gemini: k.gemini || "", deepseek: k.deepseek || "" });
    });
  }, []);

  const save = async () => {
    await chrome.storage.local.set({ apiKeys: keys });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.06)", color: "white", fontSize: 13, outline: "none",
    fontFamily: "monospace",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12, fontWeight: 600, color: "#9ca3af", marginBottom: 4,
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: "0 16px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, background: "linear-gradient(135deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          X Studio Pro
        </h1>
        <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>配置 AI API Key 以启用完整功能</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {[
          { id: "openai", label: "OpenAI API Key", placeholder: "sk-..." },
          { id: "grok", label: "Grok (xAI) API Key", placeholder: "xai-..." },
          { id: "gemini", label: "Gemini API Key", placeholder: "AIza..." },
          { id: "deepseek", label: "DeepSeek API Key", placeholder: "sk-..." },
        ].map(({ id, label, placeholder }) => (
          <div key={id}>
            <label style={labelStyle}>{label}</label>
            <input
              style={inputStyle}
              type="password"
              placeholder={placeholder}
              value={(keys as any)[id]}
              onChange={(e) => setKeys({ ...keys, [id]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <button
        onClick={save}
        style={{
          marginTop: 24, width: "100%", padding: "10px", borderRadius: 8, border: "none",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white",
          fontSize: 14, fontWeight: 600, cursor: "pointer",
        }}
      >
        {saved ? "✅ 已保存" : "💾 保存设置"}
      </button>

      <div style={{ marginTop: 32, padding: 16, borderRadius: 12, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontSize: 11, color: "#6b7280", lineHeight: 1.6 }}>
          🔒 API Key 仅存储在本地 Chrome Storage 中，不会上传到任何服务器。<br />
          💡 至少配置一个 Key 即可使用对应的 AI 功能。
        </p>
      </div>
    </div>
  );
}

const root = document.getElementById("root") || document.createElement("div");
if (!root.id) { root.id = "root"; document.body.appendChild(root); }
document.body.style.cssText = "background:#0a0a12;color:#e2e8f0;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;margin:0;padding:0";
ReactDOM.createRoot(root).render(React.createElement(React.StrictMode, null, React.createElement(OptionsPage)));
