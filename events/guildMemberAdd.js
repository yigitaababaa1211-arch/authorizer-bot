const { Events, EmbedBuilder } = require('discord.js');
const { getSettings } = require('../utils/helpers');

module.exports = {
  name: Events.GuildMemberAdd,
  once: false,
  async execute(member, client) {
    const settings = getSettings(member.guild.id);

    const ASKERI_ROLE = 'Askeri Personel';

    try {
      const askeriRole = member.guild.roles.cache.find(r => r.name === ASKERI_ROLE);
      if (askeriRole) {
        await member.roles.add(askeriRole);
      }
    } catch (e) {}

    if (settings.auto_role) {
      try {
        const role = member.guild.roles.cache.get(settings.auto_role);
        if (role) await member.roles.add(role);
      } catch (e) {}
    }

    const memberCount = member.guild.memberCount;
    const accountCreationDate = Math.floor(member.user.createdTimestamp / 1000);

    const infoEmbed = new EmbedBuilder()
      .setColor(0x2C2F33)
      .setAuthor({ name: member.guild.name + ' Autorazer', iconURL: member.guild.iconURL() })
      .addFields(
        { name: '🔔 Kullanıcı', value: member.user.toString() + ' - ' + member.user.username, inline: true },
        { name: '👤 Kullanıcı ID', value: '`' + member.user.id + '`', inline: true },
        { name: '📅 Hesap oluşturma tarihi', value: '<t:' + accountCreationDate + ':F>', inline: true },
        { name: '🌐 Sunucuya giriş sırası', value: memberCount + '/' + member.guild.memberCount, inline: true },
        { name: '🟢 Hesap güvenliği', value: 'Güvenli ✓', inline: true },
        { name: '📕', value: 'Merhabalar, sunucumuza hoş geldiniz! Sunucunuza katıldığın için üzerine **Askeri Personel** rolünü verdim!' }
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .setFooter({ text: 'WELL GUNRP V10 - Authorizer Bot', iconURL: member.guild.iconURL() })
      .setTimestamp();

    const welcomeImageEmbed = new EmbedBuilder()
      .setColor(0x2C2F33)
      .setDescription(
        member.user.toString() + '\n\n' +
        '# Hoşgeldin!\n' +
        'Sunucumuza hoşgeldin, kuralları okumayı unutma!'
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }));

    try {
      await member.send({ embeds: [infoEmbed, welcomeImageEmbed] });
      console.log('DM gonderildi: ' + member.user.tag);
    } catch (e) {
      console.log('DM gonderilemedi: ' + member.user.tag + ' - ' + e.message);
    }
  }
};