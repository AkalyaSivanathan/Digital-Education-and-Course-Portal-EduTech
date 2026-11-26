import React from "react";
import "./Btn.css";

export default function Button({ btnName }) {
  return (
    <div className="getStart">
      <button>{btnName}</button>
    </div>
  );
}
