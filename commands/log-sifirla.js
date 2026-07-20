const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { updateSetting } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('log-sifirla')
    .setDescription('Log kanalini sifirlar')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    updateSetting(interaction.guild.id, 'log_channel', null);

    const embed = new EmbedBuilder()
      .setColor(0xF39C12)
      .setTitle('Log Sifirlandi')
      .setDescription('Log kanali basariyla sifirlandi.')
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};