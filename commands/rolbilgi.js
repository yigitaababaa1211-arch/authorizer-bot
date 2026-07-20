const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rolbilgi')
    .setDescription('Bir rol hakkinda detayli bilgi verir')
    .addRoleOption(opt => opt.setName('rol').setDescription('Bilgi alinacak rol').setRequired(true)),
  async execute(interaction) {
    const role = interaction.options.getRole('rol');

    const embed = new EmbedBuilder()
      .setColor(role.color || 0x9B59B6)
      .setTitle('Rol Bilgisi - ' + role.name)
      .addFields(
        { name: 'ID', value: role.id, inline: true },
        { name: 'Renk', value: role.hexColor, inline: true },
        { name: 'Pozisyon', value: String(role.position), inline: true },
        { name: 'Uye Sayisi', value: String(role.members.size), inline: true },
        { name: 'Olusturulma', value: '<t:' + Math.floor(role.createdTimestamp / 1000) + ':F>', inline: true },
        { name: 'Mentionlanabilir', value: role.mentionable ? 'Evet' : 'Hayir', inline: true },
        { name: 'Gosteriliyor mu', value: role.hoist ? 'Evet' : 'Hayir', inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};