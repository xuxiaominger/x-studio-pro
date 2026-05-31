import React from "react";
import { useStudioStore } from "@/store/studio";

export default function Logo({ onClose }: { onClose: () => void }) {
  return (
    <div className="x-studio-header">
      <div className="x-studio-logo">
        <span>✦</span>
        <span>X Studio Pro</span>
      </div>
      <div className="x-studio-header-actions">
        <button className="x-studio-icon-btn" title="Settings" onClick={() => chrome.runtime.openOptionsPage?.()}>
          ⚙
        </button>
        <button className="x-studio-icon-btn" title="Close" onClick={onClose}>
          ✕
        </button>
      </div>
    </div>
  );
}
