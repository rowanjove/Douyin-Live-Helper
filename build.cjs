const fs = require('node:fs');
const template = fs.readFileSync('直播间小助手.template.user.js', 'utf8');
if (template.split('{{LIVE_ROOM_ID}}').length !== 4) throw Error('Unexpected template');
const script = template
  .replace('（直播间 {{LIVE_ROOM_ID}}）', '（通用版）')
  .replace('/generic-live-helper/{{LIVE_ROOM_ID}}', '/generic-live-helper/universal')
  .replace("const TARGET_ROOM_ID = '{{LIVE_ROOM_ID}}';", "const TARGET_ROOM_ID = '*';");
if (script.includes('{{LIVE_ROOM_ID}}')) throw Error('Unconfigured room');
fs.mkdirSync('dist', {recursive:true});
fs.writeFileSync('dist/Douyin-Live-Helper.user.js', script);
