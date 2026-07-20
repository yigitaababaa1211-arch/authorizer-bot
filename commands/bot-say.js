const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bot-say')
    .setDescription('Botu konusturur')
    .addStringOption(opt => opt.setName('mesaj').setDescription('Soylenecek mesaj').setRequired(true))
    .addChannelOption(opt => opt.setName('kanal').setDescription('Kanal (bos birakirsan bulundugun kanala yazar)').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const message = interaction.options.getString('mesaj');
    const channel = interaction.options.getChannel('kanal') || interaction.channel;

    await channel.send(message);
    await interaction.reply({ content: 'Mesaj gonderildi!', ephemeral: true });
  }
};