const { Events, EmbedBuilder } = require('discord.js');
const { getSettings } = require('../utils/helpers');

module.exports = {
  name: Events.GuildMemberRemove,
  once: false,
  async execute(member, client) {
    const settings = getSettings(member.guild.id);
    if (settings.welcome_channel) {
      const channel = member.guild.channels.cache.get(settings.welcome_channel);
      if (channel) {
        const embed = new EmbedBuilder()
          .setColor(0xE74C3C)
          .setTitle('Uye Ayrildi')
          .setDescription(member.user.tag + ' sunucudan ayristi.')
          .setTimestamp();
        await channel.send({ embeds: [embed] });
      }
    }
  }
};