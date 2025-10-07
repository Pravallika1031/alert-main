import React, { useState } from "react";
import "./Settings.css";

export default function Settings({ goHome }) {
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);
  const [riskAlerts, setRiskAlerts] = useState(true);
  const [reminderTime, setReminderTime] = useState("15");

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
    goHome();
  };

  return (
    <div className="settings-container">
      <h2 className="settings-title">⚙️ Alert Preferences</h2>

      <form className="settings-form" onSubmit={handleSave}>
        <label className="settings-option">
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
          Enable Notifications
        </label>

        <label className="settings-option">
          <input
            type="checkbox"
            checked={sound}
            onChange={() => setSound(!sound)}
          />
          Play Sound Alerts
        </label>

        <label className="settings-option">
          <input
            type="checkbox"
            checked={riskAlerts}
            onChange={() => setRiskAlerts(!riskAlerts)}
          />
          Show Risk Prediction Alerts
        </label>

        <label className="settings-option">
          Reminder Before Meal:
          <select
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
          >
            <option value="5">5 minutes</option>
            <option value="10">10 minutes</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
          </select>
        </label>

        <div className="settings-buttons">
          <button type="submit" className="save-btn">
            Save
          </button>
          <button type="button" className="cancel-btn" onClick={goHome}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
