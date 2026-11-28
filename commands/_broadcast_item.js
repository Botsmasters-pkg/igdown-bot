/*CMD
  command: /broadcast_item
  help: Broadcast delivery runner
  need_reply: false
CMD*/

if (options && options.message) {
  Bot.sendMessage(options.message);
}
