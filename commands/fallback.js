/*CMD
  command: *
  help: Catch all messages, verify channels, and download media
  need_reply: false
CMD*/

if (!message) {
  return;
}

let text = message.trim();

// Ignore bot commands
if (text.startsWith("/")) {
  return;
}

// Check if message contains an Instagram link
let isInstagram = 
  text.indexOf("instagram.com/reel/") !== -1 ||
  text.indexOf("instagram.com/p/") !== -1 ||
  text.indexOf("instagram.com/tv/") !== -1 ||
  text.indexOf("instagram.com/share/") !== -1;

if (!isInstagram) {
  Bot.sendMessage("❌ Please send a valid *Instagram* link.\n\n*Example:*\n`https://www.instagram.com/reel/DgC2mm_tg5G/`");
  return;
}

// Extract link
let match = text.match(/https?:\/\/(www\.)?instagram\.com\/[^\s]+/i);
let targetUrl = match ? match[0] : text;

// Check mandatory channels
let channels = Bot.getProperty("channels", []);
let isJoined = User.getProperty("channel_verified", false);

if (channels && channels.length > 0 && !isJoined) {
  let keyboard = [];
  for (let i = 0; i < channels.length; i++) {
    let ch = channels[i];
    let chClean = ch.replace("@", "");
    keyboard.push([{ text: "📢 Join " + ch, url: "https://t.me/" + chClean }]);
  }
  // Store pending link
  User.setProperty("pending_link", targetUrl, "string");
  keyboard.push([{ text: "✅ I Have Joined / Continue", callback_data: "/verify_join" }]);

  Api.sendMessage({
    text: "⚠️ *Mandatory Channel Subscription*\n\nTo download media from this bot, please join our official channel(s) first:\n\nOnce joined, tap *I Have Joined* below!",
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
  return;
}

Bot.sendMessage("⏳ *Downloading media... Please wait!*");

let baseApi = Bot.getProperty("API_URL") || "https://storebix.serv00.net/instagram";
let endpoint = baseApi + (baseApi.indexOf("?") === -1 ? "?url=" : "&url=") + encodeURIComponent(targetUrl);

HTTP.get({
  url: endpoint,
  success: "_on_download",
  error: "_on_error"
});
