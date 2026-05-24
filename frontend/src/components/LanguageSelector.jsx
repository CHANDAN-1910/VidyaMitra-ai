import React from "react";

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <div>
      <label>Select Language: </label>

      <select
        value={language}
        onChange={(e) =>
          setLanguage(e.target.value)
        }
      >
        <option value="english">English</option>
        <option value="telugu">Telugu</option>
        <option value="mixed">Mixed</option>
      </select>
    </div>
  );
}