const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { readJSON, writeJSON } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sikayet')
    .setDescription('Sikayet bildirimi yapar')
    .addStringOption(opt => opt.setName('mesaj').setDescription('Sikayet mesaji').setRequired(true))
    .addUserOption(opt => opt.setName('kisi').setDescription('Sikayet edilen kisi').setRequired(false)),
  async execute(interaction) {
    const target = interaction.options.getUser('kisi');
    const content = interaction.options.getString('mesaj');

    const complaints = readJSON('complaints.json');
    complaints.push({
      guild_id: interaction.guild.id,
      user_id: interaction.user.id,
      target_id: target ? target.id : null,
      content: content,
      status: 'beklemede',
      created_at: new Date().toISOString()
    });
    writeJSON('complaints.json', complaints);

    const embed = new EmbedBuilder()
      .setColor(0xF39C12)
      .setTitle('Sikayet Bildirildi')
      .addFields(
        { name: 'Sikayetci', value: interaction.user.tag, inline: true },
        { name: 'Hedef', value: target ? target.tag : 'Belirtilmedi', inline: true },
        { name: 'Mesaj', value: content, inline: false }
      )
      .setTimestamp();

    await interaction.reply({ content: 'Sikayetiniz alinmistir, tesekkurler.', ephemeral: true });

    const logChannel = interaction.guild.channels.cache.find(c => c.name === 'sikayet-log' || c.name === 'complaint-log');
    if (logChannel) {
      await logChannel.send({ embeds: [embed] });
    }
  }
};