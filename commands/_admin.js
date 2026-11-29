/*CMD
  command: /admin
  help: Pro Admin Control Panel
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;

if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!* You are not authorized to access the Admin Panel.");
  return;
}

if (!Bot.getProperty("ADMIN_ID")) {
  Bot.setProperty("ADMIN_ID", 8710308658, "integer");
}

let totalUsers = Bot.getProperty("total_users", 0);
let channels = Bot.getProperty("channels", []);
let apiUrl = Bot.getProperty("API_URL") || "Built-in High-Speed Engine (SnapVideo)";
let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;

// Count public vs private
let publicCount = 0;
let privateCount = 0;
for (let i = 0; i < channels.length; i++) {
  let c = channels[i];
  if (c && c.type === "private") {
    privateCount++;
  } else {
    publicCount++;
  }
}

let adminText = 
  "👑 *PRO ADMIN CONTROL PANEL*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "🆔 *Admin ID:* `8710308658`\n" +
  "👥 *Total Registered Users:* `" + totalUsers + "`\n" +
  "📢 *Channels Active:* `" + channels.length + "` (📢 Public: " + publicCount + " | 🔒 Private: " + privateCount + ")\n" +
  "🌐 *API Engine:*\n`" + apiUrl + "`\n" +
  "👤 *Support Handle(s):*\n`" + supportUsers + "`\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚡ *Control Center — Choose an action below:*";

let keyboard = [
  [
    { text: "📢 Channels Manager", callback_data: "/channels", style: "primary" },
    { text: "📣 Broadcast Message", callback_data: "/broadcast", style: "primary" }
  ],
  [
    { text: "➕ Add Public Channel", callback_data: "/add_public_channel", style: "success" },
    { text: "🔒 Add Private Channel", callback_data: "/add_private_channel", style: "success" }
  ],
  [
    { text: "💬 Support Msg Settings", callback_data: "/error_settings", style: "primary" },
    { text: "📊 Export Users CSV", callback_data: "/exportcsv", style: "primary" }
  ],
  [
    { text: "⚙️ API Engine Settings", callback_data: "/api_settings", style: "primary" },
    { text: "🔄 Refresh Stats", callback_data: "/admin", style: "success" }
  ]
];

Api.sendMessage({
  text: adminText,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: keyboard
  }
});
