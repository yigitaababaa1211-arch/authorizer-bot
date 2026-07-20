const { Events } = require('discord.js');
const { getSettings, sendLog } = require('../utils/helpers');

module.exports = {
  name: Events.GuildMemberAdd,
  once: false,
  async execute(member, client) {
    if (!member.user.bot) return;

    const settings = getSettings(member.guild.id);
    if (!settings.guard_enabled) return;

    try {
      await member.ban({ reason: 'Guard: Yetkisiz bot eklendi' });
      await sendLog(member.guild, 'Guard Koruma', member.user.tag + ' yetkisiz bot eklendi ve atildi.', 0xE74C3C);
    } catch {}
  }
};