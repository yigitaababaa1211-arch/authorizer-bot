const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ChannelType } = require('discord.js');
const { readJSON, writeJSON } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ozel-oda')
    .setDescription('Ozel oda sistemi ayarlari')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addSubcommand(sub => sub
      .setName('ac')
      .setDescription('Ozel oda acar')
      .addIntegerOption(opt => opt.setName('limit').setDescription('Kisi limiti').setRequired(false)))
    .addSubcommand(sub => sub
      .setName('ayarla')
      .setDescription('Ozel oda kategorisini ayarlar')
      .addChannelOption(opt => opt.setName('kategori').setDescription('Kategori').setRequired(true)))
    .addSubcommand(sub => sub
      .setName('sil')
      .setDescription('Ozel odanizi siler')),
  async execute(interaction) {
    const sub = interaction.options.getSubcommand();

    if (sub === 'ayarla') {
      if (!interaction.memberPermissions.has(PermissionFlagsBits.Administrator)) {
        return interaction.reply({ content: 'Yetkiniz yok.', ephemeral: true });
      }
      const category = interaction.options.getChannel('kategori');
      const { updateSetting } = require('../utils/helpers');
      updateSetting(interaction.guild.id, 'custom_room_category', category.id);
      return interaction.reply({ content: 'Ozel oda kategorisi ' + category.name + ' olarak ayarlandi.', ephemeral: true });
    }

    if (sub === 'ac') {
      const limit = interaction.options.getInteger('limit') || 0;
      const member = interaction.member;

      const customRooms = readJSON('custom_rooms.json');
      const existing = customRooms.find(r => r.owner_id === member.id && r.guild_id === interaction.guild.id);
      if (existing) return interaction.reply({ content: 'Zaten ozel odaniz var!', ephemeral: true });

      const channel = await interaction.guild.channels.create({
        name: member.user.username + ' odasi',
        type: ChannelType.GuildVoice,
        userLimit: limit || undefined
      });

      customRooms.push({ guild_id: interaction.guild.id, owner_id: member.id, channel_id: channel.id, created_at: new Date().toISOString() });
      writeJSON('custom_rooms.json', customRooms);

      const embed = new EmbedBuilder()
        .setColor(0x2ECC71)
        .setTitle('Ozel Oda Acildi')
        .setDescription('Ozel odaniz ' + channel.toString() + ' olarak acildi.')
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    }

    if (sub === 'sil') {
      let customRooms = readJSON('custom_rooms.json');
      const existing = customRooms.find(r => r.owner_id === interaction.member.id && r.guild_id === interaction.guild.id);
      if (!existing) return interaction.reply({ content: 'Ozel odaniz bulunmuyor.', ephemeral: true });

      const channel = interaction.guild.channels.cache.get(existing.channel_id);
      if (channel) await channel.delete();

      customRooms = customRooms.filter(r => !(r.owner_id === interaction.member.id && r.guild_id === interaction.guild.id));
      writeJSON('custom_rooms.json', customRooms);

      return interaction.reply({ content: 'Ozel odaniz silindi.', ephemeral: true });
    }
  }
};