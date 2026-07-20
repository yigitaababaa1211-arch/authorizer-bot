const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sendLog } = require('../utils/helpers');

const BACKUPS_DIR = path.join(__dirname, '..', 'backups');
if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sunucu-backup')
    .setDescription('Sunucu yapisinin backupunu alir')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    await interaction.deferReply();

    const guild = interaction.guild;

    const backupData = {
      name: guild.name,
      icon: guild.iconURL(),
      verificationLevel: guild.verificationLevel,
      roles: guild.roles.cache.filter(r => r.id !== guild.id).map(r => ({
        name: r.name, color: r.color, hoist: r.hoist,
        mentionable: r.mentionable, position: r.position,
        permissions: r.permissions.toString()
      })),
      channels: guild.channels.cache.map(c => ({
        name: c.name, type: c.type, position: c.position,
        parent: c.parentId, topic: c.topic || null,
        nsfw: c.nsfw || false, bitrate: c.bitrate || null,
        userLimit: c.userLimit || null
      }))
    };

    const backupId = guild.id + '-' + Date.now();
    fs.writeFileSync(path.join(BACKUPS_DIR, backupId + '.json'), JSON.stringify(backupData, null, 2));

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle('Sunucu Backup Alindi')
      .addFields(
        { name: 'Sunucu', value: guild.name, inline: true },
        { name: 'Backup ID', value: '`' + backupId + '`', inline: true },
        { name: 'Rol Sayisi', value: String(backupData.roles.length), inline: true },
        { name: 'Kanal Sayisi', value: String(backupData.channels.length), inline: true }
      )
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  }
};