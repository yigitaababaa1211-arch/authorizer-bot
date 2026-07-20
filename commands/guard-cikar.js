const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { getSettings, updateSetting } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('guard-cikar')
    .setDescription('Guard sisteminden bir rol cikarir')
    .addRoleOption(opt => opt.setName('rol').setDescription('Cikarilacak rol').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const role = interaction.options.getRole('rol');
    const settings = getSettings(interaction.guild.id);
    let guardRoles = settings.guard_roles || [];

    if (!guardRoles.includes(role.id)) {
      return interaction.reply({ content: 'Bu rol guard listesinde degil.', ephemeral: true });
    }

    guardRoles = guardRoles.filter(id => id !== role.id);
    updateSetting(interaction.guild.id, 'guard_roles', guardRoles);

    const embed = new EmbedBuilder()
      .setColor(0xE74C3C)
      .setTitle("Guard'dan Rol Cikarildi")
      .setDescription(role.toString() + ' guard listesinden cikarildi.')
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};