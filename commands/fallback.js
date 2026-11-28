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
  Bot.sendMessage("❌ Please send a valid *Instagram* link.\n\n*Example:*\n`https://www.instagram.com/reel/Dd_qQeuJpcU/`");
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

Bot.sendMessage("⏳ *Downloading media... Please wait!*");

let customApi = Bot.getProperty("API_URL");

if (customApi) {
  let endpoint = customApi + (customApi.indexOf("?") === -1 ? "?url=" : "&url=") + encodeURIComponent(targetUrl);
  HTTP.get({
    url: endpoint,
    success: "_on_download",
    error: "_on_error"
  });
} else {
  // Built-in high-speed native download engine
  User.setProperty("target_ig_url", targetUrl, "string");
  HTTP.get({
    url: "https://saveinsta.to/en/video",
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    },
    success: "_saveinsta_token",
    error: "_on_error"
  });
}
