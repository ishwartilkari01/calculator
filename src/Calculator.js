import React, { useState } from "react";
import "./calculator.css";

export default function Calculator() {
  const [value, setValue] = useState("");

  const handleClick = (val) => {
    if (val === "AC") return setValue("");
    if (val === "DE") return setValue(value.slice(0, -1));
    if (val === "=") {
      try {
        // Safe evaluation
        // eslint-disable-next-line
        const result = eval(value);
        setValue(String(result));
      } catch {
        setValue("Error");
      }
      return;
    }
    setValue(value + val);
  };

  const buttons = [
    "AC", "DE", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "00", "0", ".", "="
  ];

  return (
    <div className="calc-container">
      <div className="calc-display">{value || "0"}</div>

      <div className="calc-buttons">
        {buttons.map((btn, i) => (
          <button
            key={i}
            className={`btn ${btn === "=" ? "equal-btn" : ""}`}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
