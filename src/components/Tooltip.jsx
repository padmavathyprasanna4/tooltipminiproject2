import React, { useState } from "react";
import "./Tooltip.css";

const containerStyle = {
  display: "inline-block",
  position: "relative",
};

const tooltipStyle = {
  position: "absolute",
  bottom: "120%",
  left: "50%",
  transform: "translateX(-50%)",
  backgroundColor: "#333",
  color: "#fff",
  padding: "6px 10px",
  borderRadius: "4px",
  fontSize: "14px",
  whiteSpace: "nowrap",
};

function Tooltip({ children, content }) {
  const [show, setShow] = useState(false);

  return (
    <span
      style={containerStyle}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <span style={{ textDecoration: "underline", cursor: "pointer" }}>
        {children}
      </span>

      {show && <span style={tooltipStyle}>{content}</span>}
    </span>
  );
}

export default Tooltip;
