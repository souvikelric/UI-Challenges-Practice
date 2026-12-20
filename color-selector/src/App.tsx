import { useState } from "react";
import ColorPreview from "./components/ColorPreview";
import ColorSetter from "./components/ColorSetter";
import "./App.css";
const App = () => {
  const [currentColor, setCurrentColor] = useState("#000000");
  return (
    <div className="App">
      <ColorPreview currentColor={currentColor} />;
      <ColorSetter setCurrentColor={setCurrentColor} />
    </div>
  );
};

export default App;
