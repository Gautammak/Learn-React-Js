import { useState } from "react";
import "./App.css";
import styles from "./Button.module.css";
import styled from "styled-components";

const StyledButton = styled.button`
  background: purple;
  color: white;
  padding: 10px;
  border: none;
  margin: 10px;
`;

function App() {
  const [theme, setTheme] = useState("light");
  const [active, setActive] = useState(false);

  const inlineStyle = {
    color: "blue",
    fontSize: "22px",
    fontWeight: "bold",
  };

  return (
    <div className={theme}>
      <h1 style={inlineStyle}>React Styling</h1>

      {/* CSS */}
      <button className="btn">CSS Button</button>

      {/* CSS Module */}
      <button className={styles.moduleBtn}>CSS Module Button</button>

      {/* Styled Component */}
      <StyledButton>Styled Component</StyledButton>

      {/* Conditional Class */}
      <button
        className={active ? "active" : "inactive"}
        onClick={() => setActive(!active)}
      >
        {active ? "Active" : "Inactive"}
      </button>

      <br />
      <br />

      {/* Theme */}
      <button
        className="btn"
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default App;