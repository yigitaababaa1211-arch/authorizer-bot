const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { updateSetting } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('log-ayarla')
    .setDescription('Log kanalini ayarlar')
    .addChannelOption(opt => opt.setName('kanal').setDescription('Log kanali').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const channel = interaction.options.getChannel('kanal');
    updateSetting(interaction.guild.id, 'log_channel', channel.id);

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle('Log Kanali Ayarlandi')
      .setDescription('Log kanali ' + channel.toString() + ' olarak ayarlandi.')
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};