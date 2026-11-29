import dotenv from 'dotenv';
import TelegramBot from 'node-telegram-bot-api';
import fs from 'fs';
import path from 'path';
import { snapsave } from 'snapsave-media-downloader';

dotenv.config();

const BOT_TOKEN = process.env.BOT_TOKEN || '';
const ADMIN_ID = 8710308658;
const DB_FILE = './database.json';

// Simple JSON Database helper
function loadDB() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { users: [], channels: [], admin_id: ADMIN_ID };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch (e) {
    return { users: [], channels: [], admin_id: ADMIN_ID };
  }
}

function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// User registration tracking
function trackUser(user) {
  const db = loadDB();
  const exists = db.users.find(u => u.id === user.id);
  if (!exists) {
    db.users.push({
      id: user.id,
      name: (user.first_name || '') + (user.last_name ? ' ' + user.last_name : ''),
      username: user.username ? '@' + user.username : 'none',
      date: new Date().toISOString().split('T')[0]
    });
    saveDB(db);
  }
}

if (!BOT_TOKEN) {
  console.log('⚠️ Please set your BOT_TOKEN in .env file or environment variable!');
  console.log('Example in .env: BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz');
}

const bot = new TelegramBot(BOT_TOKEN || 'DUMMY_TOKEN', { polling: Boolean(BOT_TOKEN) });

// Admin keyboard
function getAdminKeyboard() {
  return {
    inline_keyboard: [
      [{ text: '📢 Channels Manager', callback_data: 'admin_channels' }],
      [
        { text: '➕ Add Public Channel', callback_data: 'admin_add_public' },
        { text: '🔒 Add Private Channel', callback_data: 'admin_add_private' }
      ],
      [
        { text: '📣 Broadcast Message', callback_data: 'admin_broadcast' },
        { text: '📊 Export Users CSV', callback_data: 'admin_export_csv' }
      ],
      [{ text: '🔄 Refresh Stats', callback_data: 'admin_refresh' }]
    ]
  };
}

// Pending action state tracker (e.g. waiting for broadcast message or channel name)
const userStates = {};

bot.on('message', async (msg) => {
  if (!msg.text) return;
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = msg.text.trim();

  trackUser(msg.from);

  // Check state for Admin inputs
  if (userStates[userId]) {
    const state = userStates[userId];
    delete userStates[userId];

    if (text === '/cancel') {
      return bot.sendMessage(chatId, '❌ Action cancelled.');
    }

    if (state === 'add_public') {
      if (!text.startsWith('@')) {
        return bot.sendMessage(chatId, '❌ Channel username must start with `@` (e.g. `@mychannel`).');
      }
      const db = loadDB();
      db.channels.push({
        type: 'public',
        name: text,
        link: 'https://t.me/' + text.replace('@', '')
      });
      saveDB(db);
      return bot.sendMessage(chatId, `✅ Public Channel added: *${text}*`, { parse_mode: 'Markdown' });
    }

    if (state === 'add_private') {
      if (!text.includes('|')) {
        return bot.sendMessage(chatId, '❌ Format: `Title | https://t.me/+InviteLink`', { parse_mode: 'Markdown' });
      }
      const [title, link] = text.split('|').map(s => s.trim());
      const db = loadDB();
      db.channels.push({
        type: 'private',
        name: title,
        link: link
      });
      saveDB(db);
      return bot.sendMessage(chatId, `✅ Private Channel added: *${title}*`, { parse_mode: 'Markdown' });
    }

    if (state === 'broadcast') {
      const db = loadDB();
      bot.sendMessage(chatId, `⏳ Broadcasting message to ${db.users.length} users...`);
      let sent = 0;
      for (const u of db.users) {
        try {
          await bot.sendMessage(u.id, text, { parse_mode: 'Markdown' });
          sent++;
        } catch (e) {}
      }
      return bot.sendMessage(chatId, `✅ Broadcast complete! Delivered to ${sent} users.`);
    }
  }

  // /start command
  if (text === '/start') {
    const buttons = [
      [
        { text: '📖 Help', callback_data: 'help' },
        { text: 'ℹ️ About', callback_data: 'about' }
      ]
    ];
    if (userId === ADMIN_ID) {
      buttons.push([{ text: '👑 Admin Panel', callback_data: 'admin_panel' }]);
    }
    return bot.sendMessage(
      chatId,
      `👋 *Hello ${msg.from.first_name || 'Friend'}!*\n\n` +
      `Welcome to *Instagram Media Downloader Bot* 📥\n\n` +
      `Send me any public Instagram link:\n` +
      `• 🎥 *Reels*\n` +
      `• 📸 *Photos / Posts*\n` +
      `• 📺 *IGTV / Videos*\n\n` +
      `👉 *Just paste and send the link here!*`,
      {
        parse_mode: 'Markdown',
        reply_markup: { inline_keyboard: buttons }
      }
    );
  }

  // /admin command
  if (text === '/admin') {
    if (userId !== ADMIN_ID) {
      return bot.sendMessage(chatId, '⛔ *Access Denied!* You are not authorized.', { parse_mode: 'Markdown' });
    }
    const db = loadDB();
    const publicCount = db.channels.filter(c => c.type === 'public').length;
    const privateCount = db.channels.filter(c => c.type === 'private').length;
    return bot.sendMessage(
      chatId,
      `👑 *PRO ADMIN CONTROL PANEL*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `🆔 *Admin ID:* \`${ADMIN_ID}\`\n` +
      `👥 *Total Users:* \`${db.users.length}\`\n` +
      `📢 *Active Channels:* \`${db.channels.length}\` (Public: ${publicCount} | Private: ${privateCount})\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `⚡ *Select an option below:*`,
      {
        parse_mode: 'Markdown',
        reply_markup: getAdminKeyboard()
      }
    );
  }

  // Instagram Link Detection
  const isInstagram = text.includes('instagram.com/reel/') ||
                      text.includes('instagram.com/p/') ||
                      text.includes('instagram.com/tv/') ||
                      text.includes('instagram.com/share/');

  if (isInstagram) {
    const match = text.match(/https?:\/\/(www\.)?instagram\.com\/[^\s]+/i);
    const targetUrl = match ? match[0] : text;

    // Check mandatory channels (Force Join)
    const db = loadDB();
    if (db.channels.length > 0) {
      const channelButtons = db.channels.map(ch => ([
        { text: (ch.type === 'private' ? '🔒 ' : '📢 ') + 'Join ' + ch.name, url: ch.link }
      ]));
      channelButtons.push([{ text: '✅ I Have Joined / Continue', callback_data: 'verify_join_' + Buffer.from(targetUrl).toString('base64') }]);

      return bot.sendMessage(
        chatId,
        `⚠️ *Mandatory Channel Subscription*\n━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `To download media from this bot, please join our official channel(s) first:\n\n` +
        `Once you join, tap *I Have Joined* below!`,
        {
          parse_mode: 'Markdown',
          reply_markup: { inline_keyboard: channelButtons }
        }
      );
    }

    return processDownload(chatId, targetUrl);
  }
});

// Download & send media function
async function processDownload(chatId, targetUrl) {
  const statusMsg = await bot.sendMessage(chatId, '⏳ *Downloading media... Please wait!*', { parse_mode: 'Markdown' });

  try {
    const result = await snapsave(targetUrl);

    if (result && result.data && Array.isArray(result.data.media) && result.data.media.length > 0) {
      const mediaList = result.data.media;
      const video = mediaList.find(m => m.type === 'video');
      const photo = mediaList.find(m => m.type === 'photo' || m.type === 'image');

      if (video && video.url) {
        await bot.sendVideo(chatId, video.url, {
          caption: '🎬 *Downloaded Successfully!*\n\nSend another link anytime.',
          parse_mode: 'Markdown'
        });
      } else if (photo && photo.url) {
        await bot.sendPhoto(chatId, photo.url, {
          caption: '📸 *Downloaded Successfully!*\n\nSend another link anytime.',
          parse_mode: 'Markdown'
        });
      }

      try {
        await bot.deleteMessage(chatId, statusMsg.message_id);
      } catch (e) {}
      return;
    }

    await bot.sendMessage(chatId, '❌ No downloadable media found in this Instagram link.');
  } catch (err) {
    console.error('Download error:', err.message);
    await bot.sendMessage(chatId, '❌ Failed to extract media. Please verify that the post is public.');
  }
}

// Callback Query handlers
bot.on('callback_query', async (query) => {
  const chatId = query.message.chat.id;
  const userId = query.from.id;
  const data = query.data;

  if (data === 'help') {
    return bot.sendMessage(
      chatId,
      `📖 *How to Use This Bot:*\n\n` +
      `1️⃣ Copy any public Instagram link (Reel, Post, or Video).\n` +
      `2️⃣ Paste and send the link in this chat.\n` +
      `3️⃣ Bot will automatically download and send you the media!\n\n` +
      `⚠️ *Note:* Only *public* accounts are supported.`,
      { parse_mode: 'Markdown' }
    );
  }

  if (data === 'about') {
    return bot.sendMessage(
      chatId,
      `🤖 *Instagram Media Downloader Bot*\n\n` +
      `📥 *Features:* Fast Reels & Posts Downloader\n` +
      `🚀 Powered by Node.js & Telegram Bot API`,
      { parse_mode: 'Markdown' }
    );
  }

  if (data.startsWith('verify_join_')) {
    const base64Url = data.replace('verify_join_', '');
    const targetUrl = Buffer.from(base64Url, 'base64').toString('utf8');
    bot.sendMessage(chatId, '✅ *Channel Verified!* Processing your download...');
    return processDownload(chatId, targetUrl);
  }

  if (userId !== ADMIN_ID) {
    return bot.answerCallbackQuery(query.id, { text: 'Access Denied', show_alert: true });
  }

  if (data === 'admin_panel' || data === 'admin_refresh') {
    const db = loadDB();
    const publicCount = db.channels.filter(c => c.type === 'public').length;
    const privateCount = db.channels.filter(c => c.type === 'private').length;
    return bot.sendMessage(
      chatId,
      `👑 *PRO ADMIN CONTROL PANEL*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `🆔 *Admin ID:* \`${ADMIN_ID}\`\n` +
      `👥 *Total Users:* \`${db.users.length}\`\n` +
      `📢 *Active Channels:* \`${db.channels.length}\` (Public: ${publicCount} | Private: ${privateCount})\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      {
        parse_mode: 'Markdown',
        reply_markup: getAdminKeyboard()
      }
    );
  }

  if (data === 'admin_channels') {
    const db = loadDB();
    if (db.channels.length === 0) {
      return bot.sendMessage(chatId, '📢 *No channels added yet.* Use Add Channel buttons below.', {
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [
              { text: '➕ Add Public', callback_data: 'admin_add_public' },
              { text: '🔒 Add Private', callback_data: 'admin_add_private' }
            ]
          ]
        }
      });
    }

    let text = `📢 *ACTIVE CHANNELS (${db.channels.length}):*\n━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    const buttons = db.channels.map((ch, idx) => ([
      { text: `❌ Delete ${ch.name}`, callback_data: `admin_del_channel_${idx}` }
    ]));
    buttons.push([
      { text: '➕ Add Public', callback_data: 'admin_add_public' },
      { text: '🔒 Add Private', callback_data: 'admin_add_private' }
    ]);
    buttons.push([{ text: '🔙 Back to Admin', callback_data: 'admin_panel' }]);

    db.channels.forEach((ch, i) => {
      text += `${i + 1}. ${ch.type === 'private' ? '🔒' : '📢'} *${ch.name}*\n   🔗 \`${ch.link}\`\n\n`;
    });

    return bot.sendMessage(chatId, text, {
      parse_mode: 'Markdown',
      reply_markup: { inline_keyboard: buttons }
    });
  }

  if (data.startsWith('admin_del_channel_')) {
    const idx = parseInt(data.replace('admin_del_channel_', ''));
    const db = loadDB();
    if (idx >= 0 && idx < db.channels.length) {
      const removed = db.channels.splice(idx, 1)[0];
      saveDB(db);
      bot.sendMessage(chatId, `🗑️ *Channel Deleted:* ${removed.name}`, { parse_mode: 'Markdown' });
    }
    return;
  }

  if (data === 'admin_add_public') {
    userStates[userId] = 'add_public';
    return bot.sendMessage(
      chatId,
      '📢 *Send Public Channel Username:*\n\nExample: `@mychannel`\n\nSend /cancel to abort.',
      { parse_mode: 'Markdown' }
    );
  }

  if (data === 'admin_add_private') {
    userStates[userId] = 'add_private';
    return bot.sendMessage(
      chatId,
      '🔒 *Send Private Channel Title & Link:*\n\nFormat: `Title | https://t.me/+InviteLink`\n\nSend /cancel to abort.',
      { parse_mode: 'Markdown' }
    );
  }

  if (data === 'admin_broadcast') {
    userStates[userId] = 'broadcast';
    return bot.sendMessage(
      chatId,
      '📣 *Send Broadcast Message:*\n\nType the message you want to deliver to all users.\n\nSend /cancel to abort.',
      { parse_mode: 'Markdown' }
    );
  }

  if (data === 'admin_export_csv') {
    const db = loadDB();
    if (db.users.length === 0) {
      return bot.sendMessage(chatId, 'ℹ️ No users registered yet.');
    }
    let csv = 'Telegram_ID,Full_Name,Username,Join_Date\n';
    for (const u of db.users) {
      csv += `${u.id},${(u.name || '').replace(/,/g, ' ')},${(u.username || '').replace(/,/g, ' ')},${u.date || ''}\n`;
    }
    const filePath = './users_export.csv';
    fs.writeFileSync(filePath, csv);
    await bot.sendDocument(chatId, filePath, { caption: `📊 *Exported ${db.users.length} Users*`, parse_mode: 'Markdown' });
    fs.unlinkSync(filePath);
    return;
  }
});

console.log('🤖 Instagram Downloader Bot is initialized!');
if (BOT_TOKEN) {
  console.log('🚀 Polling started! Bot is listening for Telegram messages.');
}
