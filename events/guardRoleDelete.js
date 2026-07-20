const { Events } = require('discord.js');
const { getSettings, sendLog } = require('../utils/helpers');

module.exports = {
  name: Events.GuildRoleDelete,
  once: false,
  async execute(role, client) {
    const settings = getSettings(role.guild.id);
    if (!settings.guard_enabled) return;

    const guardRoles = settings.guard_roles || [];
    if (guardRoles.includes(role.id)) {
      try {
        await role.guild.roles.create({
          name: role.name,
          color: role.color,
          hoist: role.hoist,
          mentionable: role.mentionable,
          permissions: role.permissions
        });
        await sendLog(role.guild, 'Guard Koruma', role.name + ' rolu silindi, yeniden olusturuldu.', 0xE74C3C);
      } catch {}
    }
  }
};