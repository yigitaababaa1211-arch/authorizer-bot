const { Events } = require('discord.js');
const { getSettings } = require('../utils/helpers');
const { SPAM_THRESHOLD, SPAM_TIME, ALLOWED_LINKS } = require('../utils/constants');

module.exports = {
  name: Events.MessageCreate,
  once: false,
  async execute(message, client) {
    if (message.author.bot) return;
    if (!message.guild) return;

    const settings = getSettings(message.guild.id);
    const content = message.content.toLowerCase();

    if (settings.anti_ad) {
      if (content.includes('discord.gg/') || content.includes('discord.com/invite/') || content.includes('discordapp.com/invite/')) {
        if (!message.member.permissions.has('Administrator')) {
          try { await message.delete(); } catch {}
          return message.channel.send({ content: 'Reklam yapmak yasak!', ephemeral: true }).then(m => setTimeout(() => m.delete(), 5000));
        }
      }
    }

    if (settings.anti_link) {
      const urlRegex = /https?:\/\/[^\s]+/gi;
      const urls = content.match(urlRegex);
      if (urls && !message.member.permissions.has('Administrator')) {
        for (const url of urls) {
          const isAllowed = ALLOWED_LINKS.some(link => url.includes(link));
          if (!isAllowed) {
            try { await message.delete(); } catch {}
            return message.channel.send({ content: 'Link paylasmak yasak!', ephemeral: true }).then(m => setTimeout(() => m.delete(), 5000));
          }
        }
      }
    }

    if (settings.anti_spam) {
      const now = Date.now();
      if (!client.spamMap) client.spamMap = new Map();
      if (!client.spamMap.has(message.author.id)) {
        client.spamMap.set(message.author.id, []);
      }
      const timestamps = client.spamMap.get(message.author.id);
      timestamps.push(now);
      const filtered = timestamps.filter(t => now - t < SPAM_TIME);
      client.spamMap.set(message.author.id, filtered);

      if (filtered.length >= SPAM_THRESHOLD) {
        try { await message.delete(); } catch {}
        client.spamMap.set(message.author.id, []);
        return message.channel.send({ content: 'Spam yapmak yasak!', ephemeral: true }).then(m => setTimeout(() => m.delete(), 5000));
      }
    }
  }
};