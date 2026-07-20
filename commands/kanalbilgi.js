const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kanalbilgi')
    .setDescription('Bir kanal hakkinda detayli bilgi verir')
    .addChannelOption(opt => opt.setName('kanal').setDescription('Bilgi alinacak kanal').setRequired(false)),
  async execute(interaction) {
    const channel = interaction.options.getChannel('kanal') || interaction.channel;

    const embed = new EmbedBuilder()
      .setColor(0x3498DB)
      .setTitle('Kanal Bilgisi - ' + channel.name)
      .addFields(
        { name: 'ID', value: channel.id, inline: true },
        { name: 'Tip', value: String(channel.type), inline: true },
        { name: 'Pozisyon', value: String(channel.position), inline: true },
        { name: 'NSFW', value: channel.nsfw ? 'Evet' : 'Hayir', inline: true },
        { name: 'Olusturulma', value: '<t:' + Math.floor(channel.createdTimestamp / 1000) + ':F>', inline: true }
      );

    if (channel.topic) {
      embed.addFields({ name: 'Konu', value: channel.topic, inline: false });
    }

    const permissionOverwrites = channel.permissionOverwrites.cache;
    if (permissionOverwrites.size > 0) {
      let perms = '';
      permissionOverwrites.forEach(perm => {
        const target = interaction.guild.roles.cache.get(perm.id) || interaction.guild.members.cache.get(perm.id);
        if (target) {
          perms += '**' + target.name + '**: ';
          perms += perm.allow.toArray().join(', ') || 'Yok';
          perms += ' | ';
          perms += perm.deny.toArray().join(', ') || 'Yok';
          perms += '\n';
        }
      });
      if (perms) embed.addFields({ name: 'Izinler', value: perms.substring(0, 1024), inline: false });
    }

    await interaction.reply({ embeds: [embed] });
  }
};