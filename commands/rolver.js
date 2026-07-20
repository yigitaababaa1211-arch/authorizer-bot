const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { sendLog } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rolver')
    .setDescription('Bir uyeden rol alir')
    .addUserOption(opt => opt.setName('kullanici').setDescription('Rol alinacak uye').setRequired(true))
    .addRoleOption(opt => opt.setName('rol').setDescription('Alinacak rol').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  async execute(interaction) {
    const member = interaction.guild.members.cache.get(interaction.options.getUser('kullanici').id);
    const role = interaction.options.getRole('rol');

    if (!member) return interaction.reply({ content: 'Uye bulunamadi.', ephemeral: true });
    if (!member.roles.cache.has(role.id)) {
      return interaction.reply({ content: 'Bu uyenin bu rolu yok.', ephemeral: true });
    }

    await member.roles.remove(role);

    const embed = new EmbedBuilder()
      .setColor(0xE74C3C)
      .setTitle('Rol Alindi')
      .addFields(
        { name: 'Uye', value: member.user.tag, inline: true },
        { name: 'Rol', value: role.toString(), inline: true },
        { name: 'Yetkili', value: interaction.user.tag, inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
    await sendLog(interaction.guild, 'Rol Alindi', member.user.tag + ' kullanicisinin ' + role.name + ' rolu alindi.', 0xE74C3C);
  }
};