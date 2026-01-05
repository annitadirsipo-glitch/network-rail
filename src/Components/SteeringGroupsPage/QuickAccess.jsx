import React from "react";
import "./QuickAccess.css";
import { useNavigate } from "react-router-dom";

export default function QuickAccess({ tiles = [], highlightedIds = [] }) {
  const navigate = useNavigate();

  const handleClick = (tile) => {
    if (tile.slug) {
      navigate(`/category/${tile.slug}`);
    }
  };

  if (!tiles.length) {
    return (
      <div className="quick-access-empty">
        Mark a standards category as a favourite to pin it here for quick access.
      </div>
    );
  }

  return (
    <div className="quick-access-grid">
      {tiles.map((tile) => (
        <div
          key={tile.id ?? tile.title}
          className={`quick-access-tile ${tile.slug ? "clickable" : ""} ${
            highlightedIds.includes(tile.id ?? tile.title) ? "highlight" : ""
          }`}
          style={{ background: tile.gradient }}
          onClick={() => handleClick(tile)}
        >
          <div className="tile-title">{tile.title}</div>
          <div className="tile-meta">
            {tile.items} Items &bull; {tile.size || "N/A"}
          </div>
        </div>
      ))}
    </div>
  );
}
