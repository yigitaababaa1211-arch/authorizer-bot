const { EmbedBuilder } = require('discord.js');
const db = require('./database');

function getSettings(guildId) {
  return db.getSettings(guildId);
}

function updateSetting(guildId, key, value) {
  db.updateSetting(guildId, key, value);
}

function readJSON(file) {
  return db.readJSON(file);
}

function writeJSON(file, data) {
  db.writeJSON(file, data);
}

function successEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(0x2ECC71)
    .setTitle(title)
    .setDescription(description || '')
    .setTimestamp();
}

function errorEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(0xE74C3C)
    .setTitle(title)
    .setDescription(description || '')
    .setTimestamp();
}

function infoEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(0x3498DB)
    .setTitle(title)
    .setDescription(description || '')
    .setTimestamp();
}

function logEmbed(title, description, color) {
  return new EmbedBuilder()
    .setColor(color || 0xF39C12)
    .setTitle(title)
    .setDescription(description || '')
    .setTimestamp();
}

async function sendLog(guild, title, description, color) {
  const settings = getSettings(guild.id);
  if (!settings.log_channel) return;
  const channel = guild.channels.cache.get(settings.log_channel);
  if (!channel) return;
  await channel.send({ embeds: [logEmbed(title, description, color)] });
}

module.exports = {
  getSettings,
  updateSetting,
  readJSON,
  writeJSON,
  successEmbed,
  errorEmbed,
  infoEmbed,
  logEmbed,
  sendLog
};