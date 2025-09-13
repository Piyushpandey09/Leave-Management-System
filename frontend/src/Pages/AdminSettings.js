import React, { useState } from "react";
import "../style/AdminSettings.css";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    defaultLeaveDays: 12,
    emailNotifications: true,
    enable2FA: false,
    workingDays: "Mon-Fri",
    theme: "light",
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved!");
  };

  return (
    <div className="admin-settings-container">
      <h2>System Settings</h2>
      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="setting-group">
          <label>Default Annual Leave Days</label>
          <input
            type="number"
            name="defaultLeaveDays"
            value={settings.defaultLeaveDays}
            onChange={handleChange}
            min="1"
          />
        </div>

        <div className="setting-group">
          <label>Email Notifications</label>
          <input
            type="checkbox"
            name="emailNotifications"
            checked={settings.emailNotifications}
            onChange={handleChange}
          />
        </div>

        <div className="setting-group">
          <label>Enable 2FA (Two-Factor Auth)</label>
          <input
            type="checkbox"
            name="enable2FA"
            checked={settings.enable2FA}
            onChange={handleChange}
          />
        </div>

        <div className="setting-group">
          <label>Working Days</label>
          <select
            name="workingDays"
            value={settings.workingDays}
            onChange={handleChange}
          >
            <option value="Mon-Fri">Mon-Fri</option>
            <option value="Mon-Sat">Mon-Sat</option>
            <option value="Custom">Custom</option>
          </select>
        </div>

        <div className="setting-group">
          <label>Preferred Theme</label>
          <select name="theme" value={settings.theme} onChange={handleChange}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
        </div>

        <button type="submit" className="save-settings-btn">
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default AdminSettings;
