const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

const BACKUPS_DIR = path.join(__dirname, '..', 'backups');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('backup-liste')
    .setDescription('Mevcut backuplari listeler')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    if (!fs.existsSync(BACKUPS_DIR)) {
      return interaction.reply({ content: 'Hic backup bulunmuyor.', ephemeral: true });
    }

    const files = fs.readdirSync(BACKUPS_DIR).filter(f => f.endsWith('.json'));

    if (files.length === 0) {
      return interaction.reply({ content: 'Hic backup bulunmuyor.', ephemeral: true });
    }

    const list = files.map(f => {
      const data = JSON.parse(fs.readFileSync(path.join(BACKUPS_DIR, f), 'utf-8'));
      return '**' + data.name + '**\nID: `' + f.replace('.json', '') + '`\nTarih: ' + new Date(data.createdAt || Date.now()).toLocaleDateString('tr-TR');
    }).join('\n\n');

    const embed = new EmbedBuilder()
      .setColor(0x3498DB)
      .setTitle('Backup Listesi')
      .setDescription(list.substring(0, 4096))
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};