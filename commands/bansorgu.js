const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { readJSON } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bansorgu')
    .setDescription('Bir kullanicinin ban kayitlarini goruntuler')
    .addUserOption(opt => opt.setName('kullanici').setDescription('Sorgulanacak uye').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const user = interaction.options.getUser('kullanici');
    const bans = readJSON('bans.json').filter(b => b.guild_id === interaction.guild.id && b.user_id === user.id);

    if (bans.length === 0) {
      return interaction.reply({ content: 'Bu kullanicinin ban kaydi bulunmuyor.', ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setColor(0xF39C12)
      .setTitle('Ban Sorgu - ' + user.tag)
      .setThumbnail(user.displayAvatarURL());

    for (const ban of bans.slice(0, 25)) {
      embed.addFields({
        name: 'Tarih: ' + new Date(ban.created_at).toLocaleDateString('tr-TR'),
        value: '**Yetkili:** ' + ban.mod_id + '\n**Sebep:** ' + ban.reason,
        inline: true
      });
    }

    await interaction.reply({ embeds: [embed] });
  }
};