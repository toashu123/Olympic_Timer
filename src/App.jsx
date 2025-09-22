import { useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar.jsx";
import Main from "./components/Main.jsx";
import SideBar from "./components/SideBar.jsx";
import TimeFormat from "./pages/DateHoursMinutesSeconds.jsx";
import DateFormat from "./pages/DateFormat.jsx";
import Weeks from "./pages/Weeks.jsx";
import WeeksHours from "./pages/WeeksHours.jsx";
import Year from "./pages/Year.jsx";

function App() {
  const [background, setBackground] = useState("gradient-background"); // default = gradient
  const [showSettings, setShowSettings] = useState(false); // sidebar toggle
  const [selectedFormat, setSelectedFormat] = useState("time");

  // handle background change
  const handleOptionChange = (selected) => {
    const bgMap = {
      selectBg: "gradient-background",
      option1:
        "https://daysto.imgix.net/backgrounds/happy-birthday.jpg?w=1920&h=1200&q=25&fit=crop&auto=format,compress",
      option2:
        "https://daysto.imgix.net/backgrounds/candles.jpg?w=1366&h=768&q=25&fit=crop&auto=format,compress",
      option3:
        "https://daysto.imgix.net/backgrounds/cupcake-candle.jpg?w=1920&h=1200&q=25&fit=crop&auto=format,compress",
      option4:
        "https://daysto.imgix.net/backgrounds/landscapes/beach.jpg?w=1366&h=768&q=25&fit=crop&auto=format,compress",
      option5:
        "https://daysto.imgix.net/backgrounds/landscapes/mountain.jpg?w=1920&h=1200&q=25&fit=crop&auto=format,compress",
    };

    setBackground(bgMap[selected] || "gradient-background");
  };

  const isUrl = background.startsWith("http");

  return (
    <div
      className={`min-h-screen w-screen transition-all duration-500 bg-cover bg-center ${
        isUrl ? "" : background
      }`}
      style={isUrl ? { backgroundImage: `url(${background})` } : {}}
    >
      {/* Navbar + Main */}
      <NavBar onOpenSettings={() => setShowSettings(true)} />
      <Main onOpenSettings={() => setShowSettings(true)} />

      {/* Show selected format dynamically */}
      <div >
        {selectedFormat === "time" && <TimeFormat />}
        {selectedFormat === "date" && <DateFormat />}
        {selectedFormat === "weeks" && <Weeks />}
        {selectedFormat === "weekshours" && <WeeksHours />}
        {selectedFormat === "year" && <Year />}
      </div>

      {/* Sidebar (only one instance) */}
      {showSettings && (
        <div className="fixed top-0 right-0 h-full w-80 transform transition-transform duration-300 ease-in-out translate-x-0 bg-white shadow-lg">
          <SideBar
            onClose={() => setShowSettings(false)}
            onOptionChange={handleOptionChange}
            onFormatChange={setSelectedFormat} // 👈 handle format change
          />
        </div>
      )}
    </div>
  );
}

export default App;
