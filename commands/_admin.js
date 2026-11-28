/*CMD
  command: /admin
  help: Admin Control Panel
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;

if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!* You are not authorized to access the Admin Panel.");
  return;
}

// Ensure ADMIN_ID is saved
if (!Bot.getProperty("ADMIN_ID")) {
  Bot.setProperty("ADMIN_ID", 8710308658, "integer");
}

let totalUsers = Bot.getProperty("total_users", 0);
let channels = Bot.getProperty("channels", []);
let apiUrl = Bot.getProperty("API_URL") || "https://storebix.serv00.net/instagram";

let adminText = 
  "👑 *ADMIN CONTROL PANEL*\n" +
  "━━━━━━━━━━━━━━━━━━━━━\n" +
  "🆔 *Admin ID:* `8710308658`\n" +
  "👥 *Total Registered Users:* `" + totalUsers + "`\n" +
  "📢 *Mandatory Channels:* `" + channels.length + "`\n" +
  "🌐 *API Endpoint:*\n`" + apiUrl + "`\n" +
  "━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚡ *Select an option below to manage your bot:*";

let keyboard = [
  [
    { text: "📢 Channels List", callback_data: "/channels" },
    { text: "➕ Add Channel", callback_data: "/addchannel" }
  ],
  [
    { text: "📣 Broadcast Message", callback_data: "/broadcast" },
    { text: "📊 Export Users CSV", callback_data: "/exportcsv" }
  ],
  [
    { text: "⚙️ Set API URL", callback_data: "/setapi" },
    { text: "🔄 Refresh Stats", callback_data: "/admin" }
  ]
];

Api.sendMessage({
  text: adminText,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: keyboard
  }
});

