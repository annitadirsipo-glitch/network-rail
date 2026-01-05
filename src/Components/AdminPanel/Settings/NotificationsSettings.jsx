import { Row, Col, Form, Button } from "react-bootstrap";
import SettingsSidebar from "./SettingsSidebar.jsx";
import "./GeneralSettings.css"


function NotificationsSettings() {
  return (
    <div className="settings-page">
      <SettingsSidebar />

      {/* Notification content */}
      <main className="settings-content">
        <h3 className="section-title">Notifications</h3>
        <p className="section-description">Select what you want to be notified with..</p>

        {/* Email notifications */}
        <div className="settings-group">
          <h4 className="group-title">Email Notifications</h4>
          <p className="group-description">Get notifications via email..</p>

          {/* Setting Item */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">News and Updates</span>
              <span className="setting-hint">Get the latest news and updates about our system</span>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">Tips and Tutorials</span>
              <span className="setting-hint">Get any tips or tutorials for our system and standards</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">New Releases for following standards</span>
              <span className="setting-hint">Get updated with any new releases for following standards</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">All New releases</span>
              <span className="setting-hint">Get updated with any new releases for all standards</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          {/* System Notifications */}

          <h4 className="group-title">System Notifications</h4>
          <p className="group-description">Select what you want to be notified inside our app..</p>

          {/* Setting Item */}
          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">News and Updates</span>
              <span className="setting-hint">Get the latest news and updates about our system</span>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">Tips and Tutorials</span>
              <span className="setting-hint">Get any tips or tutorials for our system and standards</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">New Releases for following standards</span>
              <span className="setting-hint">Get updated with any new releases for following standards</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-text">
              <span className="setting-label">All New releases</span>
              <span className="setting-hint">Get updated with any new releases for all standards</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="settings-actions">
          <button className="btn-secondary">Cancel</button>
          <button className="btn-primary">Save Changes</button>
        </div>
      </main>
    </div>
  );
};

export default NotificationsSettings;