const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kurallar')
    .setDescription('Sunucu kurallarini gosterir'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0xE74C3C)
      .setTitle('Sunucu Kurallari')
      .setDescription('Sunucumuzda uyulmasi gereken kurallar:')
      .addFields(
        { name: '1. Saygi', value: 'Diger uyelere saygi gosterin. Hakaret, kufur ve taciz kesinlikle yasaktir.' },
        { name: '2. Reklam', value: 'Discord sunucu, urun veya hizmet reklami yapmak yasaktir.' },
        { name: '3. Spam', value: 'Ayni mesaji tekrarlamak, cop mesaj atmak yasaktir.' },
        { name: '4. NSFW', value: 'NSFW icerik paylasmak kesinlikle yasaktir.' },
        { name: '5. Kanal Kullanimi', value: 'Kanal amacina uygun kullanilmalidir.' },
        { name: '6. Yetkililere Itaat', value: 'Yetkili kararlarina saygi gosterilmelidir.' },
        { name: '7. Dil', value: 'Turkce disinda dillerde konusmak yasaktir.' },
        { name: '8. DM', value: 'Uyeleri DMden taciz etmek yasaktir.' }
      )
      .setFooter({ text: 'Kural ihlali ceza ile sonuclanacaktir.' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};