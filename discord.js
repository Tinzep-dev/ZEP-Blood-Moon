import { DiscordSDK } from '@discord/embedded-app-sdk';
if (window.DISCORD_CLIENT_ID) {
  new DiscordSDK(window.DISCORD_CLIENT_ID).ready().catch(console.error);
}
