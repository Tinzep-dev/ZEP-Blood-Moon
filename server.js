const express = require('express');
const path = require('path');
const app = express();
app.get('/config.js', (req, res) => {
  res.type('js').send(`window.DISCORD_CLIENT_ID=${JSON.stringify(process.env.DISCORD_CLIENT_ID || '')};`);
});
app.use(express.static(path.join(__dirname, 'public')));
app.listen(process.env.PORT || 3000, () => console.log('ZEP ready'));
