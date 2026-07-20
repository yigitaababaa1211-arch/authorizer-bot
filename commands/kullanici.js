const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kullanici')
    .setDescription('Bir hakkinda detayli bilgi gosterir')
    .addUserOption(opt => opt.setName('kullanici').setDescription('Bilgi gosterilecek uye').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('kullanici') || interaction.user;
    const member = interaction.guild.members.cache.get(user.id);

    const embed = new EmbedBuilder()
      .setColor(0x3498DB)
      .setTitle('Kullanici Bilgisi - ' + user.tag)
      .setThumbnail(user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: 'ID', value: user.id, inline: true },
        { name: 'Kullanici Adi', value: user.username, inline: true },
        { name: 'Tag', value: user.discriminator, inline: true },
        { name: 'Hesap Olusturma', value: '<t:' + Math.floor(user.createdTimestamp / 1000) + ':F>', inline: true }
      )
      .setTimestamp();

    if (member) {
      embed.addFields(
        { name: 'Sunucuya Katilma', value: '<t:' + Math.floor(member.joinedTimestamp / 1000) + ':F>', inline: true },
        { name: 'Roller', value: member.roles.cache.map(r => r.toString()).join(', ').substring(0, 1024) || 'Yok', inline: false }
      );
    }

    await interaction.reply({ embeds: [embed] });
  }
};