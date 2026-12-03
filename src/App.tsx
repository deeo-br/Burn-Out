import React from "react";
import AsciiFire from "./fire"; // ajuste o caminho se necessário

const App: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <AsciiFire
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />

      <h1
        style={{
          position: "relative",
          zIndex: 1,
          margin: 0,
          color: "#ffffff",
          letterSpacing: "0.15em",
        }}
      >
        BURN-OUT
      </h1>
    </div>
  );
};

export default App;
