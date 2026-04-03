#!/usr/bin/env node
const message = `\nMyBotIA CLI (mybotia-cli) is deprecated.\n\nPlease install and use the new package instead:\n  npm install -g mybotia-sdk\n\nThe command name remains the same: \"mybotia\".\nMore info: https://www.npmjs.com/package/mybotia-sdk\n`;

console.error(message);
process.exitCode = 1;
