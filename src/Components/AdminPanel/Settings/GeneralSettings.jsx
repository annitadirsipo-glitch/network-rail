import "./GeneralSettings.css";
import SettingsSidebar from "./SettingsSidebar.jsx";

const GeneralSettings = () => {
  return (
    // Wrapper for entire settings page (sidebar + content)
    <div className="settings-page">
      
      {/* Left sidebar navigation */}
      <SettingsSidebar />

      {/* Right side main content */}
      <main className="settings-content">

        {/* Page title */}
        <h3 className="section-title">General</h3>

        {/* Page description */}
        <p className="section-description">
          Customize your settings from here.
        </p>

        {/* Preferences settings group */}
        <div className="settings-group">

          {/* Preferences section title */}
          <h4 className="group-title">Preferences</h4>

          {/* Preferences section description */}
          <p className="group-description">
            Customize your settings from here.
          </p>

          {/* Search suggestions toggle */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">Search Suggestions</span>
              <span className="setting-hint">
                Enable search suggestions
              </span>
            </div>

            {/* Toggle switch */}
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          {/* Recently added standards toggle */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">
                Recent Added Standards
              </span>
              <span className="setting-hint">
                Show recently added standards
              </span>
            </div>

            {/* Toggle switch */}
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          {/* My Picks / followed categories toggle */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">
                My Picks (Followed Categories)
              </span>
              <span className="setting-hint">
                Show followed categories
              </span>
            </div>

            {/* Toggle switch */}
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          {/* Following standards toggle */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">
                Following Standards
              </span>
              <span className="setting-hint">
                Show followed standards
              </span>
            </div>

            {/* Toggle switch */}
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          {/* Subscription section title */}
          <h4 className="group-title">Subscription</h4>

          {/* Subscription section description */}
          <p className="group-description">
            Change your subscription preferences
          </p>

          {/* Subscription updates toggle */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">
                Subscribe to updates
              </span>
              <span className="setting-hint">
                Get the latest standards updates from Network Rail standards and controls.
              </span>
            </div>

            {/* Toggle switch */}
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Footer action buttons */}
        <div className="settings-actions">
          <button className="btn-secondary">Cancel</button>
          <button className="btn-primary">Save Changes</button>
        </div>
      </main>
    </div>
  );
};

export default GeneralSettings;
