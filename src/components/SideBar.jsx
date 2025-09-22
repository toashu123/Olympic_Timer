import React, { useState } from "react";

const SideBar = ({ onClose, onOptionChange, onFormatChange }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [isBold, setIsBold] = useState(false);

  const handleClick = () => {
    setIsBold(!isBold); // toggle bold
  };

  const handleBackgroundChange = (e) => {
    const value = e.target.value;
    setSelectedOption(value);
    onOptionChange?.(value);
  };

  return (
    <div className="h-full w-full bg-white shadow-lg p-4">
      <div className="mt-5 font-medium text-lg">Settings</div>

      <div className="font-extralight mt-4">Background</div>
      <select
        value={selectedOption}
        onChange={handleBackgroundChange}
        className="border border-gray-300 rounded px-2 py-1 w-full"
        onClick={handleClick}
        style={{ fontWeight: isBold ? "bold" : "normal", cursor: "pointer" }}
      >
        <option value="selectBg">Slide Show</option>
        <option value="option1">Happy Birthday</option>
        <option value="option2">Candle</option>
        <option value="option3">Cupcakes</option>
        <option value="option4">Beach</option>
        <option value="option5">Mountain</option>
      </select>

      <div className="font-extralight mt-4">Countdown In:</div>
      <select
        onChange={(e) => onFormatChange(e.target.value)}
        className="border border-gray-300 rounded px-2 py-1 w-full"
      >
        <option value="">Select Format</option>
        <option value="time">Time Format</option>
        <option value="date">Date Format</option>
        <option value="weeks">Weeks</option>
        <option value="weekshours">Weeks + Hours</option>
        <option value="year">Year</option>
      </select>

      <div className="font-extralight mt-4">Effect</div>
      <select
        className="border border-gray-300 rounded px-2 py-1 w-full
      "
        onClick={handleClick}
        style={{ fontWeight: isBold ? "bold" : "normal", cursor: "pointer" }}
      >
        <option value="option1">None</option>
        <option value="option2">Show</option>
      </select>

      <div className="font-medium text-2xl mt-6">Global Settings</div>
      <div className="mt-2">Background Animation</div>
      <select
        className="border border-gray-300 rounded px-2 py-1 w-full"
        onClick={handleClick}
        style={{ fontWeight: isBold ? "bold" : "normal", cursor: "pointer" }}
      >
        <option value="Disable">Disable</option>
        <option value="zoom">Zoom</option>
      </select>

      <div className="font-extralight text-xs mt-4">
        Note: These settings will be stored on your computer and will only
        affect your future views of the countdown. They will not apply to
        countdowns shared with other users.
      </div>

      <button
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
        onClick={onClose}
      >
        Close
      </button>
    </div>
  );
};

export default SideBar;
