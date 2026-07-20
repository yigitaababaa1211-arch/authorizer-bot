const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function readJSON(file) {
  const filePath = path.join(DATA_DIR, file);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function writeJSON(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
}

function getSettings(guildId) {
  const settings = readJSON('settings.json');
  let guild = settings.find(s => s.guild_id === guildId);
  if (!guild) {
    guild = { guild_id: guildId, log_channel: null, welcome_channel: null, rules_channel: null, auto_role: null, guard_enabled: false, guard_roles: [], anti_ad: true, anti_spam: true, anti_link: true, anti_badword: true };
    settings.push(guild);
    writeJSON('settings.json', settings);
  }
  return guild;
}

function updateSetting(guildId, key, value) {
  const settings = readJSON('settings.json');
  let guild = settings.find(s => s.guild_id === guildId);
  if (!guild) {
    guild = { guild_id: guildId };
    settings.push(guild);
  }
  guild[key] = value;
  writeJSON('settings.json', settings);
}

function addBan(guildId, userId, modId, reason) {
  const bans = readJSON('bans.json');
  bans.push({ guild_id: guildId, user_id: userId, mod_id: modId, reason: reason || 'Belirtilmedi', created_at: new Date().toISOString() });
  writeJSON('bans.json', bans);
}

function removeBan(guildId, userId) {
  let bans = readJSON('bans.json');
  bans = bans.filter(b => !(b.guild_id === guildId && b.user_id === userId));
  writeJSON('bans.json', bans);
}

function getBans(guildId, userId) {
  const bans = readJSON('bans.json');
  return bans.filter(b => b.guild_id === guildId && b.user_id === userId);
}

function addBackup(guildId, name, data) {
  const backups = readJSON('backups.json');
  backups.push({ guild_id: guildId, name: name, data: data, created_at: new Date().toISOString() });
  writeJSON('backups.json', backups);
}

function getBackups(guildId) {
  const backups = readJSON('backups.json');
  return backups.filter(b => b.guild_id === guildId);
}

function addComplaint(guildId, userId, targetId, content) {
  const complaints = readJSON('complaints.json');
  complaints.push({ guild_id: guildId, user_id: userId, target_id: targetId, content: content, status: 'beklemede', created_at: new Date().toISOString() });
  writeJSON('complaints.json', complaints);
}

module.exports = { readJSON, writeJSON, getSettings, updateSetting, addBan, removeBan, getBans, addBackup, getBackups, addComplaint };