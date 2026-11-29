/*CMD
  command: *
  help: Catch all messages, verify channels, and download media (Concurrent & Multi-User Safe)
  need_reply: false
CMD*/

// Never run fallback on HTTP callbacks or internal system events
if (typeof content !== "undefined" && content !== null) {
  return;
}
if (typeof http_status !== "undefined" && http_status !== null) {
  return;
}

if (!message) {
  return;
}

let text = message.trim();
let isGroup = chat && (chat.chat_type === "group" || chat.chat_type === "supergroup");

// Check if user is in clone bot waiting state or sending email
if (user) {
  let isWaitingClone = Bot.getProperty("waiting_clone_email_" + user.telegramid);
  if (isWaitingClone && text.indexOf("@") !== -1 && text.indexOf(".") !== -1) {
    Bot.run({ command: "/41", options: { email: text } });
    return;
  }
}

if (text.indexOf("41 ") === 0 || text === "41") {
  Bot.run({ command: "/41" });
  return;
}

// Ignore bot commands
if (text.startsWith("/")) {
  return;
}

// Maintenance Mode check for regular users
let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
let isAdmin = user && (user.telegramid == adminId || user.telegramid == 8710308658);
let isMaint = Bot.getProperty("maintenance_mode", false);

if (isMaint && !isAdmin) {
  Bot.sendMessage(
    "🛠️ <b>Bot Under Maintenance</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "We are currently upgrading our servers to give you a faster and smoother download experience!\n\n" +
    "⏳ <i>Please check back in a little while. Thank you for your patience!</i>",
    { parse_mode: "HTML" }
  );
  return;
}

// Check if message contains an Instagram link
let isInstagram = 
  text.indexOf("instagram.com/reel/") !== -1 ||
  text.indexOf("instagram.com/p/") !== -1 ||
  text.indexOf("instagram.com/tv/") !== -1 ||
  text.indexOf("instagram.com/share/") !== -1;

if (!isInstagram) {
  // In groups, silently ignore non-Instagram chat messages
  if (!isGroup) {
    Bot.sendMessage("❌ Please send a valid *Instagram* link.\n\n*Example:*\n`https://www.instagram.com/reel/DgC2mm_tg5G/`");
  }
  return;
}

// Per-user anti-flood debounce (Guarantees smooth performance for multiple concurrent users)
if (user) {
  let lastReq = User.getProperty("last_request_time", 0);
  let nowTime = new Date().getTime();
  if (nowTime - lastReq < 1200) {
    Bot.sendMessage("⏳ <i>Please wait a second before sending another link...</i>", { parse_mode: "HTML" });
    return;
  }
  User.setProperty("last_request_time", nowTime, "integer");
}

// Extract link without risky regex
let targetUrl = text;
let words = text.split(" ");
for (let w = 0; w < words.length; w++) {
  let item = words[w].trim();
  if (item.indexOf("instagram.com/") !== -1) {
    targetUrl = item;
    break;
  }
}

// Check mandatory channels for private chats (groups skip channel gate for smooth experience)
let rawChannels = Bot.getProperty("channels", []);
let isJoined = User.getProperty("channel_verified", false);

if (!isGroup && rawChannels && rawChannels.length > 0 && !isJoined) {
  let keyboard = [];
  let row = [];

  for (let i = 0; i < rawChannels.length; i++) {
    let ch = rawChannels[i];
    let chName = typeof ch === "string" ? ch : ch.name;
    let chLink = ch.link || ("https://t.me/" + chName.replace("@", ""));

    // Pro Primary styled 2x2 buttons
    row.push({ text: "Join", url: chLink, style: "primary" });

    if (row.length === 2) {
      keyboard.push(row);
      row = [];
    }
  }

  if (row.length > 0) {
    keyboard.push(row);
  }

  User.setProperty("pending_link", targetUrl, "string");
  // Pro Success styled verification button
  keyboard.push([{ text: "✅ Joined", callback_data: "/verify_join", style: "success" }]);

  Api.sendMessage({
    text: "👑 <b>MANDATORY CHANNEL SUBSCRIPTION</b>\n" +
          "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
          "⚡ <b>Unlock High-Speed Instagram Downloads</b>\n\n" +
          "To download media from this bot, please join our official partner channels below:\n\n" +
          "👇 <b>Tap 'Join' for each channel, then tap 'Joined' to continue:</b>",
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
  return;
}

// Track incoming user chat ID and message ID for guaranteed auto-deletion
if (chat) {
  User.setProperty("user_chat_id", chat.id, "string");
}
if (request && request.message_id && user) {
  User.setProperty("user_last_msg_id", request.message_id, "integer");
}
if (user) {
  User.setProperty("download_just_completed", false, "boolean");
}

// Send download progress bar with auto-delete tracking
let progressBarText = 
  "📥 <b>Downloading Media...</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "<code>[████████████░░░░] 75%</code>\n\n" +
  "⚡ <i>Fetching high-speed stream from Instagram...</i>";

Api.sendMessage({
  chat_id: chat ? chat.id : undefined,
  text: progressBarText,
  parse_mode: "HTML",
  on_result: "/save_status_msg"
});

let cleanUrl = targetUrl.split("?")[0];
let customApi = Bot.getProperty("API_URL");

if (customApi && customApi !== "default" && customApi !== "builtin") {
  let sep = customApi.indexOf("?") === -1 ? "?url=" : "&url=";
  HTTP.get({
    url: customApi + sep + encodeURIComponent(cleanUrl),
    success: "/on_download",
    error: "/on_error"
  });
} else {
  HTTP.post({
    url: "https://snapvideo.app/api/ajaxSearch",
    headers: {
      "accept": "application/json, text/javascript, */*; q=0.01",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "origin": "https://snapvideo.app",
      "referer": "https://snapvideo.app/en",
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      "x-requested-with": "XMLHttpRequest"
    },
    body: "q=" + encodeURIComponent(cleanUrl) + "&t=media&lang=en",
    success: "/on_download",
    error: "/on_error"
  });
}
