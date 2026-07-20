const { Events, ActivityType } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log('Authorizer Bot hazir!');
    client.user.setActivity('Authorizer Bot | /help', { type: ActivityType.Watching });
  }
};