/*CMD
  command: /on_error
  help: Handle network error
  need_reply: false
CMD*/

let defaultErrorMsg = "⚠️ *Download Failed!*\n\nPlease try again later or contact support if the issue persists.";
let customError = Bot.getProperty("custom_error_msg") || defaultErrorMsg;

Bot.sendMessage(customError);
