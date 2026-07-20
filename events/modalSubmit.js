const { Events } = require('discord.js');
const { updateSetting } = require('../utils/helpers');

module.exports = {
  name: Events.InteractionCreate,
  once: false,
  async execute(interaction, client) {
    if (!interaction.isModalSubmit()) return;

    if (interaction.customId === 'modal_log') {
      const channelId = interaction.fields.getTextInputValue('log_channel_id');
      const channel = interaction.guild.channels.cache.get(channelId);
      if (!channel) return interaction.reply({ content: 'Kanal bulunamadi!', ephemeral: true });

      updateSetting(interaction.guild.id, 'log_channel', channelId);
      return interaction.reply({ content: 'Log kanali ' + channel.toString() + ' olarak ayarlandi!', ephemeral: true });
    }

    if (interaction.customId === 'modal_welcome') {
      const channelId = interaction.fields.getTextInputValue('welcome_channel_id');
      const channel = interaction.guild.channels.cache.get(channelId);
      if (!channel) return interaction.reply({ content: 'Kanal bulunamadi!', ephemeral: true });

      updateSetting(interaction.guild.id, 'welcome_channel', channelId);
      return interaction.reply({ content: 'Hosgeldin kanali ' + channel.toString() + ' olarak ayarlandi!', ephemeral: true });
    }

    if (interaction.customId === 'modal_otorol') {
      const roleId = interaction.fields.getTextInputValue('otorol_id');
      const role = interaction.guild.roles.cache.get(roleId);
      if (!role) return interaction.reply({ content: 'Rol bulunamadi!', ephemeral: true });

      updateSetting(interaction.guild.id, 'auto_role', roleId);
      return interaction.reply({ content: 'Oto-rol ' + role.toString() + ' olarak ayarlandi!', ephemeral: true });
    }
  }
};