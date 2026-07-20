const { Events } = require('discord.js');
const { getSettings, sendLog } = require('../utils/helpers');

module.exports = {
  name: Events.GuildRoleUpdate,
  once: false,
  async execute(oldRole, newRole, client) {
    const settings = getSettings(newRole.guild.id);
    if (!settings.guard_enabled) return;

    const guardRoles = settings.guard_roles || [];
    if (guardRoles.includes(newRole.id)) {
      try {
        await newRole.setPosition(oldRole.position);
        await newRole.setColor(oldRole.color);
        await newRole.setName(oldRole.name);
        await sendLog(newRole.guild, 'Guard Koruma', newRole.name + ' rolu degistirilmeye calisildi, geri alindi.', 0xE74C3C);
      } catch {}
    }
  }
};