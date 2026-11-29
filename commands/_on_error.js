/*CMD
  command: /on_error
  help: Handle network error
  need_reply: false
CMD*/

let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;
let defaultErrorMsg = "❌ <b>Download Failed</b>\nPlease try again later or send screenshot to " + supportUsers;
let customError = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

Bot.sendMessage(customError, { parse_mode: "HTML" });
