// NestedButtons.jsx
import React from "react";

export default function NestedButtons() {
  function handleOuterClick() {
    alert("Outer container clicked!");
  }

  function handleInnerClick(e) {
    
    e.stopPropagation();
    alert("Inner button clicked!");
  }

  return (
    <div
      onClick={handleOuterClick}
      style={{
        padding: "40px",
        backgroundColor: "#919191",
        borderRadius: "12px",
        textAlign: "center",
        cursor: "pointer",
      }}
    >
      <h2>Outer Container</h2>

      <button
        onClick={handleInnerClick}
        style={{
          padding: "12px 20px",
          backgroundColor: "#6366f1",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "12px",
        }}
      >
        Inner Button
      </button>
    </div>
  );
}