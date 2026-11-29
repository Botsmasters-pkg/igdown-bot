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

// Check mandatory channels (both public & private)
let rawChannels = Bot.getProperty("channels", []);
let isJoined = User.getProperty("channel_verified", false);

if (rawChannels && rawChannels.length > 0 && !isJoined) {
  let keyboard = [];
  
  for (let i = 0; i < rawChannels.length; i++) {
    let ch = rawChannels[i];
    let chType = ch.type || "public";
    let chName = typeof ch === "string" ? ch : ch.name;
    let chLink = ch.link || ("https://t.me/" + chName.replace("@", ""));
    let icon = chType === "private" ? "🔒" : "📢";

    keyboard.push([{ text: icon + " Join " + chName, url: chLink }]);
  }

  User.setProperty("pending_link", targetUrl, "string");
  keyboard.push([{ text: "✅ I Have Joined / Continue", callback_data: "/verify_join" }]);

  Api.sendMessage({
    text: "⚠️ *Mandatory Channel Subscription*\n━━━━━━━━━━━━━━━━━━━━━━━━━\nTo download media from this bot, please join our official channel(s) first:\n\nOnce you join, tap *I Have Joined* below!",
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
  return;
}

let apiUrl = Bot.getProperty("API_URL");

if (!apiUrl) {
  Bot.sendMessage(
    "⚠️ *API Backend Not Configured!*\n━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "Admin needs to set the download API backend URL using:\n`/setapi https://your-vercel-domain.vercel.app/api`\n\n" +
    "Please contact the Bot Admin."
  );
  return;
}

Bot.sendMessage("⏳ *Downloading media... Please wait!*");

let sep = apiUrl.indexOf("?") === -1 ? "?url=" : "&url=";
let fullUrl = apiUrl + sep + encodeURIComponent(targetUrl);

HTTP.get({
  url: fullUrl,
  success: "_on_download",
  error: "_on_error"
});
