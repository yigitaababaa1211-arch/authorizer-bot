const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { updateSetting } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('guard')
    .setDescription('Guard korumasini acar/kapar')
    .addStringOption(opt =>
      opt.setName('durum')
        .setDescription('Guard durumu')
        .setRequired(true)
        .addChoices(
          { name: 'Ac', value: 'ac' },
          { name: 'Kapat', value: 'kapat' }
        ))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const durum = interaction.options.getString('durum');
    const enabled = durum === 'ac';

    updateSetting(interaction.guild.id, 'guard_enabled', enabled);

    const embed = new EmbedBuilder()
      .setColor(enabled ? 0x2ECC71 : 0xE74C3C)
      .setTitle(enabled ? 'Guard Aktif' : 'Guard Kapatildi')
      .setDescription(enabled ? 'Guard korumasi aktif edildi.' : 'Guard korumasi devre disi birakildi.')
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};