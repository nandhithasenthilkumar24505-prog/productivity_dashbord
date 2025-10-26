import React, { useState } from "react";
import { useDrag, useDrop } from "react-dnd";

const ItemType = "WIDGET";

export default function WidgetContainer({ index, widgets, setWidgets, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [size, setSize] = useState({ width: 320, height: 205 });

  const [, drag] = useDrag({
    type: ItemType,
    item: { index }
  });

  const [, drop] = useDrop({
    accept: ItemType,
    hover: (item) => {
      if (item.index !== index) {
        const updated = [...widgets];
        const [moved] = updated.splice(item.index, 1);
        updated.splice(index, 0, moved);
        setWidgets(updated);
        item.index = index;
      }
    }
  });

  const handleResize = (e) => {
    const width = Math.max(200, e.target.valueAsNumber || 320);
    setSize((s) => ({ ...s, width }));
  };

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`widget-container${collapsed ? " collapsed" : ""}`}
      style={{
        minWidth: 200,
        width: size.width,
        minHeight: 150,
        height: size.height
      }}
    >
      <div className="widget-header">
        <button onClick={() => setCollapsed((v) => !v)}>
          {collapsed ? "Expand" : "Collapse"}
        </button>
        <input
          title="Resize"
          type="range"
          min={200}
          max={500}
          value={size.width}
          onChange={handleResize}
          style={{ marginLeft: 10 }}
        />
      </div>
      {!collapsed && <div className="widget-content">{children}</div>}
    </div>
  );
}
