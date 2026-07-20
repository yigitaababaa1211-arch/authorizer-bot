const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { getSettings, updateSetting } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('guard-ekle')
    .setDescription('Guard sistemine bir rol ekler')
    .addRoleOption(opt => opt.setName('rol').setDescription('Eklenecek rol').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const role = interaction.options.getRole('rol');
    const settings = getSettings(interaction.guild.id);
    let guardRoles = settings.guard_roles || [];

    if (guardRoles.includes(role.id)) {
      return interaction.reply({ content: 'Bu rol zaten guard listesinde.', ephemeral: true });
    }

    guardRoles.push(role.id);
    updateSetting(interaction.guild.id, 'guard_roles', guardRoles);

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle("Guard'a Rol Eklendi")
      .setDescription(role.toString() + ' guard listesine eklendi.')
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};