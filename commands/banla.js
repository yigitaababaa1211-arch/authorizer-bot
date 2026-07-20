const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { readJSON, writeJSON, sendLog } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('banla')
    .setDescription('Bir uyeyi yasaklar')
    .addUserOption(opt => opt.setName('kullanici').setDescription('Yasaklanacak uye').setRequired(true))
    .addStringOption(opt => opt.setName('sebep').setDescription('Yasaklama sebebi').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const user = interaction.options.getUser('kullanici');
    const reason = interaction.options.getString('sebep') || 'Belirtilmedi';
    const member = interaction.guild.members.cache.get(user.id);

    if (!member) return interaction.reply({ content: 'Uye bulunamadi.', ephemeral: true });
    if (!member.bannable) return interaction.reply({ content: 'Bu uyeyi yasaklayamam.', ephemeral: true });
    if (user.id === interaction.user.id) return interaction.reply({ content: 'Kendinizi yasaklayamazsiniz.', ephemeral: true });

    const bans = readJSON('bans.json');
    bans.push({
      guild_id: interaction.guild.id,
      user_id: user.id,
      mod_id: interaction.user.id,
      reason: reason,
      created_at: new Date().toISOString()
    });
    writeJSON('bans.json', bans);

    await member.ban({ reason });

    const embed = new EmbedBuilder()
      .setColor(0xE74C3C)
      .setTitle('Uye Yasaklandi')
      .addFields(
        { name: 'Uye', value: user.tag, inline: true },
        { name: 'Yetkili', value: interaction.user.tag, inline: true },
        { name: 'Sebep', value: reason, inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
    await sendLog(interaction.guild, 'Ban', user.tag + ' yasaklandi. Sebep: ' + reason, 0xE74C3C);
  }
};