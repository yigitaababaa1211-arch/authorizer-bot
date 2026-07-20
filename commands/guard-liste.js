const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { getSettings } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('guard-liste')
    .setDescription('Guard rollerini listeler')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const settings = getSettings(interaction.guild.id);
    const guardRoles = settings.guard_roles || [];

    if (guardRoles.length === 0) {
      return interaction.reply({ content: 'Guard listesinde hic rol yok.', ephemeral: true });
    }

    const roleList = guardRoles.map(id => {
      const role = interaction.guild.roles.cache.get(id);
      return role ? role.toString() : 'Bilinmeyen Rol (' + id + ')';
    }).join('\n');

    const embed = new EmbedBuilder()
      .setColor(0xE67E22)
      .setTitle('Guard Rolleri')
      .setDescription(roleList)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};