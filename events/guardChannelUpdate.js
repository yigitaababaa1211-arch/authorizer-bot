const { Events } = require('discord.js');
const { getSettings, sendLog } = require('../utils/helpers');

module.exports = {
  name: Events.ChannelUpdate,
  once: false,
  async execute(oldChannel, newChannel, client) {
    const settings = getSettings(newChannel.guild.id);
    if (!settings.guard_enabled) return;

    if (oldChannel.name !== newChannel.name) {
      try {
        await newChannel.setName(oldChannel.name);
        await sendLog(newChannel.guild, 'Guard Koruma', newChannel.name + ' kanal adi degistirildi, geri alindi.', 0xE74C3C);
      } catch {}
    }
  }
};