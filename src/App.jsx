import React from "react";
import Tooltip from "./components/Tooltip";

function App() {
  return (
    <div style={{ padding: "80px", textAlign: "center" }}>
      <h1>Mini Project 2: Tooltip</h1>

      <Tooltip content="This text appears when you hover">
        Hover over this text
      </Tooltip>
    </div>
  );
}

export default App;
