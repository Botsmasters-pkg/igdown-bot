/*CMD
  command: @
  help: Global pre-handler for user tracking
  need_reply: false
CMD*/

// Guard against background tasks or webhooks where user is undefined
if (!user) {
  return;
}

// Track user registration for Stats, Broadcast, and CSV Export
let isKnown = User.getProperty("is_registered");
if (!isKnown) {
  User.setProperty("is_registered", true, "boolean");

  let count = Bot.getProperty("total_users", 0);
  Bot.setProperty("total_users", count + 1, "integer");

  let users = Bot.getProperty("users_list", []);
  let uInfo = {
    id: user.telegramid,
    name: (user.first_name || "") + (user.last_name ? " " + user.last_name : ""),
    username: user.username ? "@" + user.username : "none",
    date: new Date().toISOString().split("T")[0]
  };
  users.push(uInfo);
  Bot.setProperty("users_list", users, "json");
}
