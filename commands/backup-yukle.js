const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sendLog } = require('../utils/helpers');

const BACKUPS_DIR = path.join(__dirname, '..', 'backups');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('backup-yukle')
    .setDescription('Backup dosyasini sunucuya yukler')
    .addStringOption(opt => opt.setName('backup-id').setDescription('Yuklenecek backup ID').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const backupId = interaction.options.getString('backup-id');
    const filePath = path.join(BACKUPS_DIR, backupId + '.json');

    if (!fs.existsSync(filePath)) {
      return interaction.reply({ content: 'Backup bulunamadi.', ephemeral: true });
    }

    await interaction.deferReply();

    const backupData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const guild = interaction.guild;
    let log = [];

    for (const roleData of backupData.roles) {
      try {
        await guild.roles.create({
          name: roleData.name, color: roleData.color,
          hoist: roleData.hoist, mentionable: roleData.mentionable,
          permissions: BigInt(roleData.permissions)
        });
        log.push('Rol olusturuldu: ' + roleData.name);
      } catch (e) { log.push('Rol hatasi: ' + roleData.name); }
    }

    const catMap = new Map();
    for (const ch of backupData.channels) {
      if (ch.type === 4) {
        try {
          const cat = await guild.channels.create({ name: ch.name, type: 4, position: ch.position });
          catMap.set(ch.name, cat.id);
          log.push('Kategori olusturuldu: ' + ch.name);
        } catch { log.push('Kategori hatasi: ' + ch.name); }
      }
    }

    for (const ch of backupData.channels) {
      if (ch.type === 4) continue;
      try {
        const opts = { name: ch.name, type: ch.type, position: ch.position };
        if (ch.parent && catMap.has(ch.parent)) opts.parent = catMap.get(ch.parent);
        if (ch.topic) opts.topic = ch.topic;
        if (ch.userLimit) opts.userLimit = ch.userLimit;
        await guild.channels.create(opts);
        log.push('Kanal olusturuldu: ' + ch.name);
      } catch { log.push('Kanal hatasi: ' + ch.name); }
    }

    const embed = new EmbedBuilder()
      .setColor(0x2ECC71)
      .setTitle('Backup Yuklendi')
      .setDescription(log.join('\n').substring(0, 4096))
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
    await sendLog(guild, 'Backup Yuklendi', backupId + ' backupi yuklendi.', 0x2ECC71);
  }
};