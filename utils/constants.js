const BAD_WORDS = [
  'amk', 'amq', 'aq', 'orospu', 'orospucocu', 'piç', 'pic', 'sik', 'sikeyim',
  'amcik', 'amcığı', 'amcıgı', 'got', 'göt', 'götveren', 'yarrak', 'yarak',
  'sikerim', 'sikiyim', 'mk', 'mq', 'oc', 'ananı', 'anan', 'sikimsonic',
  'ibne', 'ibn', 'kahpe', 'kaltak', 'orospu', 'pezevenk', 'pezo',
  'ananinami', 'ananin', 'babanin', 'anneni', 'baben', 'kavat', 'dangalak',
  'salak', 'gerizekali', '/aptal', 'mal', 'geri_zekali', 'amına', 'amini',
  'gotunu', 'götünü', 'yavşak', 'yavsak', ' şerefsiz', 'serefsiz',
  'alçak', 'namert', 'hains', 'hain', 'kalleş', 'kalleş', 'nankör', 'nankor'
];

const SPAM_THRESHOLD = 5;
const SPAM_TIME = 7000;

const ALLOWED_LINKS = [
  'discord.gg',
  'discord.com',
  'discordapp.com',
  'youtube.com',
  'youtu.be',
  'twitch.tv',
  'roblox.com',
  'twitter.com',
  'x.com',
  'instagram.com',
  'tiktok.com',
  'facebook.com',
  'github.com'
];

const CHANNEL_TYPES = {
  GUILD_TEXT: 0,
  GUILD_VOICE: 2,
  GUILD_CATEGORY: 4,
  GUILD_ANNOUNCEMENT: 5,
  GUILD_STAGE_VOICE: 13
};

const EMBED_COLORS = {
  SUCCESS: 0x2ECC71,
  ERROR: 0xE74C3C,
  WARNING: 0xF39C12,
  INFO: 0x3498DB,
  LOG: 0x9B59B6,
  GUARD: 0xE67E22
};

module.exports = {
  BAD_WORDS,
  SPAM_THRESHOLD,
  SPAM_TIME,
  ALLOWED_LINKS,
  CHANNEL_TYPES,
  EMBED_COLORS
};