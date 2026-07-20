const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { updateSetting } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('oto-rol')
    .setDescription('Oto-rol sistemi ayarlari')
    .addRoleOption(opt => opt.setName('rol').setDescription('Otomatik verilecek rol').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const role = interaction.options.getRole('rol');

    if (!role) {
      updateSetting(interaction.guild.id, 'auto_role', null);
      return interaction.reply({ content: 'Oto-rol sistemi kapatildi.', ephemeral: true });
    }

    updateSetting(interaction.guild.id, 'auto_role', role.id);

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle('Oto-Rol Ayarlandi')
      .setDescription('Yeni katilan uyelere otomatik olarak ' + role.toString() + ' rolu verilecek.')
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};