/*CMD
  command: /save_status_msg
  help: Save status message ID for auto-deletion
  need_reply: false
CMD*/

var msgId = null;

if (typeof options !== "undefined" && options) {
  if (options.result && options.result.message_id) {
    msgId = options.result.message_id;
  } else if (options.message_id) {
    msgId = options.message_id;
  }
}

if (!msgId && typeof content !== "undefined" && content) {
  try {
    var parsed = JSON.parse(content);
    if (parsed.result && parsed.result.message_id) {
      msgId = parsed.result.message_id;
    } else if (parsed.message_id) {
      msgId = parsed.message_id;
    }
  } catch (e) {}
}

if (!msgId && typeof request !== "undefined" && request && request.message_id) {
  msgId = request.message_id;
}

if (msgId && user) {
  User.setProperty("last_status_msg_id", msgId, "integer");

  // If download already finished, delete progress bar immediately
  var isDone = User.getProperty("download_just_completed");
  if (isDone) {
    var targetChatId = (chat && chat.id) ? chat.id : User.getProperty("user_chat_id");
    if (!targetChatId) {
      targetChatId = user.telegramid;
    }
    if (targetChatId) {
      try {
        Api.deleteMessage({
          chat_id: targetChatId,
          message_id: msgId
        });
      } catch (e) {}
    }
    User.setProperty("download_just_completed", false, "boolean");
    User.setProperty("last_status_msg_id", null, "integer");
  }
}
