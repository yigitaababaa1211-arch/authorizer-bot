const { Events, ChannelType } = require('discord.js');
const { getSettings, sendLog } = require('../utils/helpers');

module.exports = {
  name: Events.ChannelDelete,
  once: false,
  async execute(channel, client) {
    const settings = getSettings(channel.guild.id);
    if (!settings.guard_enabled) return;

    try {
      await channel.guild.channels.create({
        name: channel.name,
        type: channel.type,
        topic: channel.topic || null,
        parent: channel.parent || null,
        position: channel.position,
        nsfw: channel.nsfw || false,
        bitrate: channel.bitrate || undefined,
        userLimit: channel.userLimit || undefined
      });
      await sendLog(channel.guild, 'Guard Koruma', channel.name + ' kanali silindi, yeniden olusturuldu.', 0xE74C3C);
    } catch {}
  }
};