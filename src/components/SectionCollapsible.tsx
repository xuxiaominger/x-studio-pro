import React, { useState } from "react";

interface Props {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export default function SectionCollapsible({ title, defaultOpen = false, children }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="x-studio-section">
      <div className="x-studio-section-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <span style={{ fontSize: 10, color: "var(--x-studio-text-dim)", transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "none" }}>
          ▼
        </span>
      </div>
      {open && <div className="x-studio-section-body">{children}</div>}
    </div>
  );
}
