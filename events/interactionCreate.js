const { Events, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');
const { getSettings, updateSetting } = require('../utils/helpers');
const { readJSON, writeJSON } = require('../utils/database');

module.exports = {
  name: Events.InteractionCreate,
  once: false,
  async execute(interaction, client) {
    if (!interaction.isButton()) return;
    if (!interaction.customId.startsWith('panel_')) return;
    if (!interaction.memberPermissions.has('Administrator')) {
      return interaction.reply({ content: 'Yetkiniz yok.', ephemeral: true });
    }

    const id = interaction.customId;

    if (id === 'panel_log') {
      const modal = new ModalBuilder().setCustomId('modal_log').setTitle('Log Kanali Ayarla');
      const input = new TextInputBuilder().setCustomId('log_channel_id').setLabel('Log Kanal ID').setStyle(TextInputStyle.Short).setRequired(true);
      modal.addComponents(new ActionRowBuilder().addComponents(input));
      return interaction.showModal(modal);
    }

    if (id === 'panel_welcome') {
      const modal = new ModalBuilder().setCustomId('modal_welcome').setTitle('Hosgeldin Kanali Ayarla');
      const input = new TextInputBuilder().setCustomId('welcome_channel_id').setLabel('Hosgeldin Kanal ID').setStyle(TextInputStyle.Short).setRequired(true);
      modal.addComponents(new ActionRowBuilder().addComponents(input));
      return interaction.showModal(modal);
    }

    if (id === 'panel_otorol') {
      const modal = new ModalBuilder().setCustomId('modal_otorol').setTitle('Oto-Rol Ayarla');
      const input = new TextInputBuilder().setCustomId('otorol_id').setLabel('Oto-Rol ID').setStyle(TextInputStyle.Short).setRequired(true);
      modal.addComponents(new ActionRowBuilder().addComponents(input));
      return interaction.showModal(modal);
    }

    if (id === 'panel_guard_ac') {
      updateSetting(interaction.guild.id, 'guard_enabled', true);
      return interaction.reply({ content: 'Guard aktif edildi!', ephemeral: true });
    }

    if (id === 'panel_guard_kapat') {
      updateSetting(interaction.guild.id, 'guard_enabled', false);
      return interaction.reply({ content: 'Guard kapatildi!', ephemeral: true });
    }

    if (id === 'panel_banafi') {
      const bans = await interaction.guild.bans.fetch();
      if (bans.size === 0) return interaction.reply({ content: 'Banli uye yok.', ephemeral: true });

      let success = 0;
      for (const [userId] of bans) {
        try { await interaction.guild.members.unban(userId); success++; } catch {}
      }
      return interaction.reply({ content: success + ' ban kaldirildi.', ephemeral: true });
    }

    if (id === 'panel_log_sifirla') {
      updateSetting(interaction.guild.id, 'log_channel', null);
      return interaction.reply({ content: 'Log kanali sifirlandi.', ephemeral: true });
    }

    if (id === 'panel_bot_kapat') {
      return interaction.reply({ content: 'Bot kapatiliyor...', ephemeral: true }).then(() => {
        setTimeout(() => process.exit(), 1000);
      });
    }
  }
};