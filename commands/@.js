/*CMD
  command: @
  help: Global pre-handler for user tracking & concurrency optimization
  need_reply: false
CMD*/

// Guard against background tasks or webhooks where user is undefined
if (!user) {
  return;
}

// Track user registration once per user (High-performance & non-blocking)
let isKnown = User.getProperty("is_registered");
if (!isKnown) {
  User.setProperty("is_registered", true, "boolean");
  User.setProperty("join_date", new Date().toISOString(), "string");

  let count = Bot.getProperty("total_users", 0);
  Bot.setProperty("total_users", count + 1, "integer");

  // Keep user list bounded for high concurrency & database performance
  let users = Bot.getProperty("users_list", []);
  if (users.length >= 500) {
    users.shift(); // keep recent active users
  }
  users.push({
    id: user.telegramid,
    name: (user.first_name || "") + (user.last_name ? " " + user.last_name : ""),
    username: user.username ? "@" + user.username : "none",
    date: new Date().toISOString().split("T")[0]
  });
  Bot.setProperty("users_list", users, "json");
}
