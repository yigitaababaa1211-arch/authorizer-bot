const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { sendLog } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rolal')
    .setDescription('Bir uyeye rol verir')
    .addUserOption(opt => opt.setName('kullanici').setDescription('Rol verilecek uye').setRequired(true))
    .addRoleOption(opt => opt.setName('rol').setDescription('Verilecek rol').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  async execute(interaction) {
    const member = interaction.guild.members.cache.get(interaction.options.getUser('kullanici').id);
    const role = interaction.options.getRole('rol');

    if (!member) return interaction.reply({ content: 'Uye bulunamadi.', ephemeral: true });
    if (role.position >= interaction.guild.members.me.roles.highest.position) {
      return interaction.reply({ content: 'Bu rolu veremem, rol benim en yuksek rolumden yuksek.', ephemeral: true });
    }

    if (member.roles.cache.has(role.id)) {
      return interaction.reply({ content: 'Bu uye zaten bu role sahip.', ephemeral: true });
    }

    await member.roles.add(role);

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle('Rol Verildi')
      .addFields(
        { name: 'Uye', value: member.user.tag, inline: true },
        { name: 'Rol', value: role.toString(), inline: true },
        { name: 'Yetkili', value: interaction.user.tag, inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
    await sendLog(interaction.guild, 'Rol Verildi', member.user.tag + ' kullanicisina ' + role.name + ' rolu verildi.', 0x2ECC71);
  }
};