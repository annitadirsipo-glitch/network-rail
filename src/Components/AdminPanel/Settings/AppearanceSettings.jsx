import { useState } from "react";
import SettingsSidebar from "./SettingsSidebar.jsx";
import "./AppearanceSettings.css";
import "./GeneralSettings.css";

import lightSvg from "../../../assets/icons/Light.svg";
import darkSvg from "../../../assets/icons/Dark.svg";
import systemSvg from "../../../assets/icons/preference.svg";

const AppearanceSettings = () => {
  const [theme, setTheme] = useState("light");

  // Available theme options
  const themes = [
    {
      key: "light",
      label: "Light",
      img: lightSvg,
    },
    {
      key: "dark",
      label: "Dark",
      img: darkSvg,
    },
    {
      key: "system",
      label: "System Preference",
      img: systemSvg,
    },
  ];

  return (
    <div className="settings-page">
      {/* Left sidebar */}
      <SettingsSidebar />

      {/* Main content */}
      <main className="settings-content">
        
        <div>
          <h3 className="section-title">Appearance</h3>
          <p className="section-description">
            Change how your Dashboard looks and Feels..
          </p>
        </div>

        <div>
          {/* Section header */}
          <div className="settings-group">
            <h4 className="group-title">Interface Theme</h4>
            <p className="group-description">
              Change or customize your theme from here...
            </p>
          </div>
          <div className="demo-test">

            {/* Theme cards */}
            <div className="theme-options">
              {themes.map(({ key, label, img }) => (
                <div
                  key={key}
                  role="button"
                  tabIndex={0}
                  aria-pressed={theme === key}
                  className={`theme-card ${theme === key ? "active" : ""}`}
                  onClick={() => setTheme(key)}
                  onKeyDown={(e) => e.key === "Enter" && setTheme(key)}
                >
                  <div className="mode-container">
                    <span className="mode-label">{label}</span>
                    <span className="mode-radio" />
                  </div>

                  <img src={img} alt={`${label} theme`} />
                </div>
              ))}
            </div>

            {/* Footer actions */}
            <div className="settings-actions">
              <button className="btn-secondary">Cancel</button>
              <button className="btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AppearanceSettings;
