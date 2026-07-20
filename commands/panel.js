const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { getSettings } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('panel')
    .setDescription('Yonetim panelini gosterir')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const settings = getSettings(interaction.guild.id);

    const row1 = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('panel_log').setLabel('Log Ayarla').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('panel_welcome').setLabel('Hosgeldin Ayarla').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('panel_otorol').setLabel('Oto-Rol').setStyle(ButtonStyle.Primary)
    );

    const row2 = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('panel_guard_ac').setLabel('Guard Ac').setStyle(ButtonStyle.Success),
      new ButtonBuilder().setCustomId('panel_guard_kapat').setLabel('Guard Kapat').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('panel_banafi').setLabel('Toplu Ban Affi').setStyle(ButtonStyle.Danger)
    );

    const row3 = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('panel_log_sifirla').setLabel('Log Sifirla').setStyle(ButtonStyle.Secondary),
      new ButtonBuilder().setCustomId('panel_bot_kapat').setLabel('Botu Kapat').setStyle(ButtonStyle.Danger)
    );

    const embed = new EmbedBuilder()
      .setColor(0x9B59B6)
      .setTitle('Yonetim Paneli')
      .setDescription('Asagidaki butonlari kullanarak botu yonetebilirsiniz.')
      .addFields(
        { name: 'Guard Durumu', value: settings.guard_enabled ? 'Aktif' : 'Kapali', inline: true },
        { name: 'Log Kanali', value: settings.log_channel ? '<#' + settings.log_channel + '>' : 'Ayarlanmadi', inline: true },
        { name: 'Oto-Rol', value: settings.auto_role ? '<@&' + settings.auto_role + '>' : 'Ayarlanmadi', inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed], components: [row1, row2, row3] });
  }
};