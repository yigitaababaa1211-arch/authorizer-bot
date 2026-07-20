const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { readJSON, writeJSON, sendLog } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('banac')
    .setDescription('Bir uyeyin yasagini kaldirir')
    .addUserOption(opt => opt.setName('kullanici').setDescription('Yasagi kaldirilacak uye').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const user = interaction.options.getUser('kullanici');

    let bans = readJSON('bans.json');
    bans = bans.filter(b => !(b.guild_id === interaction.guild.id && b.user_id === user.id));
    writeJSON('bans.json', bans);

    try {
      await interaction.guild.members.unban(user.id);

      const embed = new EmbedBuilder()
        .setColor(0x2ECC71)
        .setTitle('Yasak Kaldirildi')
        .addFields(
          { name: 'Uye', value: user.tag, inline: true },
          { name: 'Yetkili', value: interaction.user.tag, inline: true }
        )
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
      await sendLog(interaction.guild, 'Unban', user.tag + ' yasagi kaldirildi.', 0x2ECC71);
    } catch (e) {
      await interaction.reply({ content: 'Yasak kaldirilirken hata olustu.', ephemeral: true });
    }
  }
};