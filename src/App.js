import React from "react";
import LanguageSwitcher from "./components/LanguageSwitcher/LanguageSwitcher";
import Home from "./pages/Home";
import "./styles/globals.css";

function App() {
  return (
    <>
      <LanguageSwitcher />
      <Home />
    </>
  );
}

export default App;
