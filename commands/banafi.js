const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { readJSON, writeJSON, sendLog } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('banafi')
    .setDescription('Tum banlari toplu olarak kaldirir')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const bans = await interaction.guild.bans.fetch();
    if (bans.size === 0) {
      return interaction.reply({ content: 'Sunucuda banli uye bulunmuyor.', ephemeral: true });
    }

    let success = 0;
    let failed = 0;

    for (const [id, ban] of bans) {
      try {
        await interaction.guild.members.unban(id);
        success++;
      } catch {
        failed++;
      }
    }

    let allBans = readJSON('bans.json');
    allBans = allBans.filter(b => b.guild_id !== interaction.guild.id);
    writeJSON('bans.json', allBans);

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle('Toplu Ban Affi')
      .addFields(
        { name: 'Kaldirilan', value: String(success), inline: true },
        { name: 'Basarisiz', value: String(failed), inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
    await sendLog(interaction.guild, 'Toplu Ban Affi', success + ' ban kaldirildi.', 0x2ECC71);
  }
};