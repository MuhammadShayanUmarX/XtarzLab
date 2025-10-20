import db from "../database/database.js";

// Get all settings
export const getAllSettings = () => {
  const stmt = db.prepare("SELECT * FROM settings");
  const settings = stmt.all();

  // Convert to object
  const settingsObj = {};
  settings.forEach((setting) => {
    settingsObj[setting.key] = setting.value;
  });

  return settingsObj;
};

// Get setting by key
export const getSetting = (key) => {
  const stmt = db.prepare("SELECT value FROM settings WHERE key = ?");
  const result = stmt.get(key);
  return result ? result.value : null;
};

// Update setting
export const updateSetting = (key, value) => {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO settings (key, value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
  `);

  return stmt.run(key, value);
};

// Update multiple settings
export const updateSettings = (settingsData) => {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO settings (key, value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
  `);

  const results = [];
  for (const [key, value] of Object.entries(settingsData)) {
    results.push(stmt.run(key, value));
  }

  return results;
};
