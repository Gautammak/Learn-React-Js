import { useState } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./theme";
import GlobalStyles from "./GlobalStyles";

import Button from "./components/Button";
import Card from "./components/Card";
import Input from "./components/Input";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <GlobalStyles />

      <Button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Theme" : "Dark Theme"}
      </Button>

      <Card>
        <h2>React Card</h2>
        <p>This card changes its colors based on the selected theme.</p>
      </Card>

      <Input placeholder="Enter your name" />
    </ThemeProvider>
  );
}

export default App;